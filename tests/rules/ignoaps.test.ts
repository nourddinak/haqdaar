import { describe, it, expect } from "vitest";
import scheme from "@/lib/rules/ignoaps";
import { evaluate } from "@/lib/engine/evaluate";
import type { Answers } from "@/lib/answers";

const base: Answers = {
  ageYears: 70,
  monthlyHouseholdIncomeInr: 1000,
  landOwnedAcres: 0,
  householdSize: 2,
  rationCard: "antyodaya",
  maritalStatus: "widowed",
  hasDisability: false,
  disabilityPercent: null,
  alreadyReceivesGovernmentPension: false,
  stateCode: "KA",
};

describe("ignoaps", () => {
  it("cites at least one official source with a check date", () => {
    expect(scheme.sources.length).toBeGreaterThan(0);
    for (const s of scheme.sources) {
      expect(s.url).toMatch(/^https:\/\/[^ ]+\.(gov|nic)\.in/);
      expect(s.checkedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("lists documents, an office, and at least one known rejection reason", () => {
    expect(scheme.documents.length).toBeGreaterThan(0);
    expect(scheme.office.length).toBeGreaterThan(0);
    expect(scheme.commonRejections.length).toBeGreaterThan(0);
  });

  it("qualifies someone who clearly meets every criterion", () => {
    const [d] = evaluate(base, [scheme]);
    expect(d.outcome).toBe("qualifies");
  });

  it("fails at the age boundary (59 is below 60)", () => {
    const [d] = evaluate({ ...base, ageYears: 59 }, [scheme]);
    expect(d.failed).toContain("age60");
  });

  it("passes exactly at the age threshold (60)", () => {
    const [d] = evaluate({ ...base, ageYears: 60 }, [scheme]);
    expect(d.failed).not.toContain("age60");
  });

  it("is a near miss at the bottom of the within-reach band (57)", () => {
    const [d] = evaluate({ ...base, ageYears: 57 }, [scheme]);
    expect(d.outcome).toBe("near_miss");
  });

  it("is not eligible just below the within-reach band (56)", () => {
    const [d] = evaluate({ ...base, ageYears: 56 }, [scheme]);
    expect(d.outcome).toBe("not_eligible");
  });

  it("is a near miss, never not-eligible, for someone with no ration card", () => {
    const [d] = evaluate({ ...base, rationCard: "none" }, [scheme]);
    expect(d.failed).toContain("bpl");
    expect(d.outcome).toBe("near_miss");
  });

  it("is a near miss, never a match, for someone with another kind of ration card", () => {
    const [d] = evaluate({ ...base, rationCard: "other" }, [scheme]);
    expect(d.failed).toEqual(["bpl"]);
    expect(d.outcome).toBe("near_miss");
  });
});
