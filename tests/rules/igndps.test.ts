import { describe, it, expect } from "vitest";
import scheme from "@/lib/rules/igndps";
import { evaluate } from "@/lib/engine/evaluate";
import type { Answers } from "@/lib/answers";

const base: Answers = {
  ageYears: 45,
  monthlyHouseholdIncomeInr: 1000,
  landOwnedAcres: 0,
  householdSize: 2,
  rationCard: "antyodaya",
  maritalStatus: "single",
  hasDisability: true,
  disabilityPercent: 80,
  alreadyReceivesGovernmentPension: false,
  stateCode: "KA",
};

describe("igndps", () => {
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

  it("fails at the lower age boundary (17 is below 18)", () => {
    const [d] = evaluate({ ...base, ageYears: 17 }, [scheme]);
    expect(d.failed).toContain("age18");
  });

  it("passes exactly at the lower age threshold (18)", () => {
    const [d] = evaluate({ ...base, ageYears: 18 }, [scheme]);
    expect(d.failed).not.toContain("age18");
  });

  it.each([59, 60, 79, 80, 95])("has no upper age limit — a person aged %i qualifies", (ageYears) => {
    const [d] = evaluate({ ...base, ageYears }, [scheme]);
    expect(d.outcome).toBe("qualifies");
  });

  it("tells people aged 80 or over to ask which pension applies", () => {
    expect(scheme.commonRejections.some((r) => /80 or older.*ask.*which pension applies/.test(r))).toBe(true);
  });

  it("states both amounts, since the pension rises at 80", () => {
    expect(scheme.benefit).toMatch(/₹300 .*79.*₹500 .*80/);
  });

  it("tells people about the approved change without encoding it as already in force", () => {
    expect(scheme.commonRejections.join(" ")).toMatch(/October 2026.*₹375/);
    expect(scheme.benefit).not.toContain("₹375");
  });

  it("is a near miss just below 40%, and gives the reason", () => {
    const [d] = evaluate({ ...base, disabilityPercent: 39 }, [scheme]);
    expect(d.failed).toEqual(["percent40"]);
    expect(d.outcome).toBe("near_miss");
  });

  it.each([40, 79])("qualifies at %i%, since the level is changing from 80% to 40%", (disabilityPercent) => {
    const [d] = evaluate({ ...base, disabilityPercent }, [scheme]);
    expect(d.outcome).toBe("qualifies");
  });

  it("does not mention the percentage to someone with no certificate", () => {
    const [d] = evaluate({ ...base, hasDisability: false, disabilityPercent: null }, [scheme]);
    expect(d.failed).toEqual(["hasDisabilityCertificate"]);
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
