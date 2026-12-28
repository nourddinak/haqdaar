import type { Scheme } from "@/lib/rules/types";

/**
 * Source of every value in this file: see `sources` below and docs/research/pmsym.md. The
 * main source is the PIB Research Unit factsheet "Pradhan Mantri Shram Yogi Maandhan Yojana: Ensuring Financial Security for
 * India's Unorganised Workforce" (Ministry of Labour and Employment), 4 March 2025.
 *
 * This is a scheme a person JOINS and pays into: "qualifies" means "may enrol".
 *
 * Age: the published band is "18 to 40 years" and the contribution table has a row for entry
 * at 40, so 40 passes.
 *
 * Income: the official ceiling is the WORKER's own monthly income of ₹15,000 or less, but
 * the Answers model records household income. `incomeUpTo15000` uses the same logically
 * safe conditional as `pmkisan.ts`: household income at or under ₹15,000 means the
 * worker's own income necessarily is too (provably qualifies); household income above it
 * is genuinely unknown — another earner may account for it — so it is a near miss with
 * the rule explained, never a flat "not eligible".
 *
 * Pension: the factsheet's exclusion "Should not be receiving benefits from any other
 * government pension scheme" maps directly onto `alreadyReceivesGovernmentPension`, so it
 * is encoded. It is not within reach: it is a standing fact, not a near miss.
 *
 * Criteria omitted (no field in the Answers model, so carried in `commonRejections`):
 * working in the unorganised sector; membership of EPF, ESIC or NPS; paying income tax.
 */
const scheme: Scheme = {
  id: "pmsym",
  name: "Pradhan Mantri Shram Yogi Maan-dhan (PM-SYM)",
  authority: "central",
  benefitHeadline: "₹3,000 a month from 60",
  benefit:
    "A pension of ₹3,000 a month from age 60 for life, for workers in the unorganised " +
    "sector — street vendors, domestic workers, construction and farm labourers, and " +
    "similar work. You pay ₹55 to ₹200 a month depending on your age when you join, and " +
    "the government puts in the same amount. If you die after 60, your husband or wife " +
    "gets half the pension.",
  documents: [
    "Aadhaar card",
    "Savings bank or Jan Dhan account details, with the IFSC code",
    "Mobile number",
    "Cash for the first monthly payment — later payments are taken from your account automatically",
  ],
  office:
    "Your nearest Common Service Centre (CSC), or the Maandhan portal (maandhan.in). Labour offices, LIC branches and ESIC/EPFO offices can explain the scheme. Helpline: 1800 2676 888.",
  commonRejections: [
    "You are a member of EPF, ESIC or NPS, or work in the organised sector.",
    "You have already joined the farmers' pension (PM-KMY) — the two cannot be combined.",
    "You pay income tax.",
    "Your own monthly income is more than ₹15,000.",
    "You already receive benefits from another government pension scheme.",
  ],
  stateTopUpPossible: false,
  sources: [
    {
      url: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/mar/doc202534512301.pdf",
      checkedOn: "2026-12-26",
    },
  ],
  criteria: [
    {
      id: "age18to40",
      describe: "You are between 18 and 40 years old",
      test: (a) => a.ageYears >= 18 && a.ageYears <= 40,
      withinReach: (a) => a.ageYears >= 16 && a.ageYears < 18,
    },
    {
      id: "incomeUpTo15000",
      describe: "Your own monthly income is ₹15,000 or less",
      test: (a) => a.monthlyHouseholdIncomeInr <= 15000,
      withinReach: () => true,
      cannotTell:
        "This limit is on your own income, not your family's. If you earn ₹15,000 a month or less yourself, you may meet this rule.",
    },
    {
      id: "noOtherGovtPension",
      describe: "You do not already receive another government pension",
      test: (a) => !a.alreadyReceivesGovernmentPension,
    },
  ],
};

export default scheme;
