import { describe, it, expect } from "vitest";
import apy from "@/lib/rules/apy";
import pmsym from "@/lib/rules/pmsym";
import pmkmy, { TWO_HECTARES_IN_ACRES } from "@/lib/rules/pmkmy";
import { evaluate } from "@/lib/engine/evaluate";
import { YOUNG_WORKER, itHasTheBasics, itEnforcesAgeBand } from "./newSchemes.shared";

describe("apy", () => {
  itHasTheBasics(apy);
  itEnforcesAgeBand(apy, "age18to39", 18, 39);

  it("turns away someone who is already 40 — joining closes at the 40th birthday", () => {
    expect(evaluate({ ...YOUNG_WORKER, ageYears: 39 }, [apy])[0].outcome).toBe("qualifies");
    expect(evaluate({ ...YOUNG_WORKER, ageYears: 40 }, [apy])[0].outcome).toBe("not_eligible");
  });

  it("carries the income-tax bar as a rejection reason, since no answer can decide it", () => {
    expect(apy.commonRejections.join(" ")).toMatch(/income-tax payer.*1 October 2022/);
  });
});

describe("pmsym", () => {
  itHasTheBasics(pmsym);
  itEnforcesAgeBand(pmsym, "age18to40", 18, 40);

  const run = (patch: Partial<typeof YOUNG_WORKER>) =>
    evaluate({ ...YOUNG_WORKER, ...patch }, [pmsym])[0];

  it("passes exactly at ₹15,000 household income", () => {
    expect(run({ monthlyHouseholdIncomeInr: 15000 }).failed).not.toContain("incomeUpTo15000");
  });

  it("fails at ₹15,001, but as a near miss — another earner may account for it", () => {
    const d = run({ monthlyHouseholdIncomeInr: 15001 });
    expect(d.failed).toContain("incomeUpTo15000");
    expect(d.outcome).toBe("near_miss");
  });

  it("is not eligible for someone already drawing a government pension", () => {
    const d = run({ alreadyReceivesGovernmentPension: true });
    expect(d.failed).toContain("noOtherGovtPension");
    expect(d.outcome).toBe("not_eligible");
  });

  it("does not need land — a landless worker qualifies", () => {
    expect(run({ landOwnedAcres: 0 }).outcome).toBe("qualifies");
  });
});

describe("pmkmy", () => {
  itHasTheBasics(pmkmy);
  itEnforcesAgeBand(pmkmy, "age18to40", 18, 40);

  const run = (landOwnedAcres: number) =>
    evaluate({ ...YOUNG_WORKER, landOwnedAcres }, [pmkmy])[0];

  it("converts 2 hectares to acres correctly", () => {
    expect(TWO_HECTARES_IN_ACRES).toBeCloseTo(2 * 2.47105, 3);
  });

  it("qualifies a farmer with 1 acre", () => {
    expect(run(1).outcome).toBe("qualifies");
  });

  it("qualifies a farmer with a very small plot (0.1 acres)", () => {
    expect(run(0.1).outcome).toBe("qualifies");
  });

  it("passes exactly at 2 hectares, and at 4.94 acres", () => {
    expect(run(TWO_HECTARES_IN_ACRES).failed).not.toContain("upTo2Hectares");
    expect(run(4.94).failed).not.toContain("upTo2Hectares");
  });

  it("fails just above 2 hectares (4.95 acres), with no reach band", () => {
    const d = run(4.95);
    expect(d.failed).toContain("upTo2Hectares");
    expect(d.outcome).toBe("not_eligible");
  });

  it("names the exclusions no answer can decide", () => {
    const text = pmkmy.commonRejections.join(" ");
    for (const term of ["NPS", "PM-SYM", "income tax", "retired government"]) {
      expect(text).toContain(term);
    }
  });

  it("is not eligible for someone who owns no land", () => {
    const d = run(0);
    expect(d.failed).toContain("ownsLand");
    expect(d.outcome).toBe("not_eligible");
  });
});
