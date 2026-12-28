import { describe, it, expect } from "vitest";
import scheme from "@/lib/rules/pmkisan";
import { evaluate } from "@/lib/engine/evaluate";
import type { Answers } from "@/lib/answers";

const base: Answers = {
  ageYears: 65,
  monthlyHouseholdIncomeInr: 3000,
  landOwnedAcres: 1,
  householdSize: 2,
  rationCard: "antyodaya",
  maritalStatus: "widowed",
  hasDisability: false,
  disabilityPercent: null,
  alreadyReceivesGovernmentPension: false,
  stateCode: "KA",
};

describe("pmkisan", () => {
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

  it("qualifies a landowning farmer who draws no government pension", () => {
    const [d] = evaluate(base, [scheme]);
    expect(d.outcome).toBe("qualifies");
  });

  it("has no land ceiling — a large landholding still qualifies", () => {
    const [d] = evaluate({ ...base, landOwnedAcres: 50 }, [scheme]);
    expect(d.failed).not.toContain("ownsLand");
  });

  it("fails ownsLand at the boundary of owning no land", () => {
    const [d] = evaluate({ ...base, landOwnedAcres: 0 }, [scheme]);
    expect(d.failed).toContain("ownsLand");
  });

  it("passes ownsLand for a very small plot", () => {
    const [d] = evaluate({ ...base, landOwnedAcres: 0.1 }, [scheme]);
    expect(d.failed).not.toContain("ownsLand");
  });

  it("passes notHighPensioner just below the Rs.10,000 pension threshold", () => {
    const [d] = evaluate(
      { ...base, alreadyReceivesGovernmentPension: true, monthlyHouseholdIncomeInr: 9999 },
      [scheme],
    );
    expect(d.failed).not.toContain("notHighPensioner");
  });

  it("fails notHighPensioner at the Rs.10,000 pension threshold, but as a near miss", () => {
    const [d] = evaluate(
      { ...base, alreadyReceivesGovernmentPension: true, monthlyHouseholdIncomeInr: 10000 },
      [scheme],
    );
    expect(d.failed).toContain("notHighPensioner");
    expect(d.outcome).toBe("near_miss");
  });

  it("passes notHighPensioner unconditionally when no pension is received at all", () => {
    const [d] = evaluate(
      { ...base, alreadyReceivesGovernmentPension: false, monthlyHouseholdIncomeInr: 50000 },
      [scheme],
    );
    expect(d.failed).not.toContain("notHighPensioner");
  });

  it("names the exclusions no answer can decide", () => {
    const text = scheme.commonRejections.join(" ");
    for (const term of [
      "government or public-sector employee",
      "income tax",
      ...["doctor", "engineer", "lawyer", "chartered accountant", "architect"],
      ...["constitutional", "minister", "MP", "MLA", "mayor", "district panchayat chair"],
    ]) {
      expect(text).toContain(term);
    }
  });
});
