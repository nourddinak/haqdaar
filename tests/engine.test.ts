import { describe, it, expect } from "vitest";
import { evaluate } from "@/lib/engine/evaluate";
import type { Scheme } from "@/lib/rules/types";
import type { Answers } from "@/lib/answers";

const answers: Answers = {
  ageYears: 58,
  monthlyHouseholdIncomeInr: 2000,
  landOwnedAcres: 0,
  rationCard: "antyodaya",
  maritalStatus: "widowed",
  hasDisability: false,
  disabilityPercent: null,
  alreadyReceivesGovernmentPension: false,
  stateCode: "KA",
};

// A fixture scheme — deliberately not a real one, so engine tests never
// depend on a rule that might later be corrected.
const fixture: Scheme = {
  id: "fixture",
  name: "Fixture Scheme",
  authority: "central",
  benefitHeadline: "₹1,000 a month",
  benefit: "A monthly payment",
  documents: ["Aadhaar"],
  office: "Block office",
  commonRejections: ["Name mismatch on Aadhaar"],
  stateTopUpPossible: false,
  sources: [{ url: "https://example.gov.in/fixture", checkedOn: "2026-08-19" }],
  criteria: [
    {
      id: "age60",
      describe: "You are 60 or older",
      test: (a) => a.ageYears >= 60,
      withinReach: (a) => a.ageYears >= 57,
    },
    {
      id: "lowIncome",
      describe: "Household income is below ₹3,000 a month",
      test: (a) => a.monthlyHouseholdIncomeInr < 3000,
    },
  ],
};

// A second fixture whose two criteria BOTH declare withinReach — for the
// "multiple within-reach failures still merge into a single near-miss"
// case. `fixture` above cannot exercise this: its `lowIncome` criterion
// declares no withinReach at all, so any scenario failing both of
// `fixture`'s criteria falls to not_eligible instead.
const bothWithinReach: Scheme = {
  ...fixture,
  id: "bothWithinReach",
  criteria: [
    {
      id: "age60",
      describe: "You are 60 or older",
      test: (a) => a.ageYears >= 60,
      withinReach: (a) => a.ageYears >= 57,
    },
    {
      id: "bpl",
      describe: "Your household is on the BPL list",
      test: (a) => a.rationCard === "antyodaya" || a.rationCard === "priority",
      withinReach: () => true,
    },
  ],
};

describe("evaluate", () => {
  it("qualifies when every criterion passes", () => {
    const [d] = evaluate({ ...answers, ageYears: 67 }, [fixture]);
    expect(d.outcome).toBe("qualifies");
    expect(d.failed).toEqual([]);
    expect(d.blocking).toBeNull();
  });

  it("returns a near miss when one within-reach criterion fails", () => {
    const [d] = evaluate(answers, [fixture]); // 58 — fails age, but within reach
    expect(d.outcome).toBe("near_miss");
    expect(d.failed).toEqual(["age60"]);
    expect(d.blocking?.id).toBe("age60");
  });

  it("is not eligible when the single failure is out of reach", () => {
    const [d] = evaluate({ ...answers, ageYears: 30 }, [fixture]);
    expect(d.outcome).toBe("not_eligible");
    expect(d.blocking).toBeNull();
  });

  it("is not eligible when two criteria fail", () => {
    const [d] = evaluate({ ...answers, ageYears: 58, monthlyHouseholdIncomeInr: 9000 }, [fixture]);
    expect(d.outcome).toBe("not_eligible");
    expect(d.failed).toEqual(["age60", "lowIncome"]);
  });

  it("is a near miss when multiple failing criteria are all within reach", () => {
    const [d] = evaluate({ ...answers, ageYears: 58, rationCard: "none" }, [bothWithinReach]);
    expect(d.outcome).toBe("near_miss");
    expect(d.failed).toEqual(["age60", "bpl"]);
    expect(d.blocking?.id).toBe("age60");
  });

  it("is not eligible when one of two failing criteria declares no withinReach at all", () => {
    const [d] = evaluate({ ...answers, ageYears: 58, monthlyHouseholdIncomeInr: 5000 }, [fixture]);
    expect(d.outcome).toBe("not_eligible");
    expect(d.blocking).toBeNull();
  });

  it("never mutates the answers it is given", () => {
    const frozen = Object.freeze({ ...answers });
    expect(() => evaluate(frozen, [fixture])).not.toThrow();
  });

  it("returns one determination per scheme, in registry order", () => {
    const second: Scheme = { ...fixture, id: "fixture2" };
    expect(evaluate(answers, [fixture, second]).map((d) => d.schemeId)).toEqual([
      "fixture",
      "fixture2",
    ]);
  });
});
