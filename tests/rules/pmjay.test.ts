import { describe, it, expect } from "vitest";
import scheme from "@/lib/rules/pmjay";
import { evaluate } from "@/lib/engine/evaluate";
import type { Answers } from "@/lib/answers";

const base: Answers = {
  ageYears: 75,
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

describe("pmjay", () => {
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

  it("qualifies someone who is clearly 70 or above, regardless of income", () => {
    const [d] = evaluate({ ...base, monthlyHouseholdIncomeInr: 50000 }, [scheme]);
    expect(d.outcome).toBe("qualifies");
  });

  it("fails at the age boundary (69 is below 70)", () => {
    const [d] = evaluate({ ...base, ageYears: 69 }, [scheme]);
    expect(d.failed).toContain("age70");
  });

  it("passes exactly at the age threshold (70)", () => {
    const [d] = evaluate({ ...base, ageYears: 70 }, [scheme]);
    expect(d.failed).not.toContain("age70");
  });

  it("is a near miss, never not-eligible, for someone under 70", () => {
    const [d] = evaluate({ ...base, ageYears: 50 }, [scheme]);
    expect(d.outcome).toBe("near_miss");
  });

  it("does not suggest that a ration card is needed to register", () => {
    const [toRegister, ...forTreatment] = scheme.documents;
    expect(toRegister).toMatch(/get the card.*Aadhaar.*No other document/);
    expect(toRegister).not.toMatch(/ration/i);
    expect(forTreatment.join(" ")).toMatch(/treatment.*ration card/);
  });

  it("says that people aged 70 or above in one family share the amount", () => {
    expect(scheme.benefit).toMatch(/more than one person in your family is 70 or above, they share/);
  });

  it("says that the choice between schemes can be made only once", () => {
    expect(scheme.commonRejections.join(" ")).toMatch(/CGHS.*must choose.*only once/);
  });
});
