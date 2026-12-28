import type { Scheme } from "@/lib/rules/types";

/**
 * Source of every value in this file: see `sources` below and docs/research/igndps.md.
 *
 * Age and amount: the Press Information Bureau backgrounder on the National Social
 * Assistance Programme (November 2025, PRID 2187327) gives ₹300 a month to people aged 18 to
 * 79 with severe or multiple disabilities and ₹500 a month from 80, for families below the
 * poverty line. The support rises at 80 rather than stopping, so there is a lower age limit
 * and no upper one.
 *
 * Correction, 2026-12-26: this file used to encode 18–59, taken from the text of the
 * nsap.dord.gov.in home page in August 2026. That turned away every disabled person aged 60
 * or over, against the PIB text above.
 *
 * PENDING CHANGE — re-check this file first. On 14 October 2026 the Cabinet renamed the
 * scheme "Pradhan Mantri Divyangjan Pension Yojana", raised the amounts to ₹375 (up to 79)
 * and ₹625 (80 and over), lowered the disability level from 80% to 40% and removed the
 * minimum age, with guidelines to be issued and implemented within three months (DD News,
 * cited below). No guidelines had been found by the date checked, so the existing rules are
 * still encoded and the change is described in `commonRejections`.
 *
 * At 80 — the amount is settled, the scheme it is paid under is not. The October 2014 NSAP
 * guidelines say only that the beneficiary "will get Rs.500/- per month" after 80. MyGov's
 * NSAP page and a CAG audit report say people are shifted to IGNOAPS at 80. So nobody is
 * turned away here for being over 80, and `commonRejections` tells them to ask.
 *
 * On `commonRejections`: no government page publishes a list of why IGNDPS applications are
 * turned away. The reasons below are DERIVED from rows that were verified — the required
 * documents, the BPL condition, and the differing disability percentages. They are written
 * as things to check and ask about, and must not be read, or presented, as an official
 * enumeration.
 *
 * Criteria omitted:
 * - No test for 80%. The percentage in use is in the middle of changing from 80% to 40% and
 *   state practice already differs (Kerala states 40%), so testing for 80% would wrongly turn
 *   people away. It is explained in `commonRejections` instead. No source gives the pension
 *   below 40%, so `percent40` tests that, as "close" only: a state could have its own rule.
 * - No "already receives another pension" exclusion — this is stated only
 *   on Kerala's page for its own state-run variant, which also uses a
 *   different (40%) disability threshold, so it is not treated as a
 *   general central-scheme rule.
 */
const scheme: Scheme = {
  id: "igndps",
  name: "Indira Gandhi National Disability Pension Scheme (IGNDPS)",
  authority: "central",
  benefitHeadline: "₹300–₹500 a month",
  benefit:
    "A monthly pension of ₹300 from age 18 up to 79, rising to ₹500 a month from age 80. " +
    "Many states add a top-up on top of this amount — ask your local office what your state pays.",
  documents: [
    "Application form",
    "Passport-size photograph",
    "Age proof",
    "Disability certificate from a recognized government medical board",
    "BPL certificate or proof that your household is on the BPL list",
    "Bank or post office account details",
  ],
  office:
    "Apply through your local self-government body — Gram Panchayat, Janpad Panchayat, or Municipality. The exact front-line office varies by state; enrolment is also available via the UMANG app.",
  commonRejections: [
    "The rules are changing. In October 2026 the government approved a higher pension (₹375 a month, or ₹625 from age 80), a lower disability level of 40%, and no minimum age. Ask the office whether this has started. The new name is Pradhan Mantri Divyangjan Pension Yojana.",
    "The disability percentage required differs by state — commonly 80%, but some states (such as Kerala) use a lower figure. Carry your disability certificate and ask locally what percentage your state requires.",
    "Missing a valid disability certificate from a recognized medical board.",
    "Your household is not on the BPL list — this is checked against the official list, not against your ration card alone.",
    "If you are 80 or older, ask the office which pension applies to you — this one or the old-age pension (IGNOAPS). Some official pages say people move to the old-age pension at 80.",
  ],
  stateTopUpPossible: true,
  sources: [
    {
      url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2187327",
      checkedOn: "2026-12-26",
    },
    {
      url: "https://ddnews.gov.in/en/cabinet-approves-rs-53428-crore-social-assistance-programme-expands-disability-pension-eligibility/",
      checkedOn: "2026-12-28",
    },
    {
      url: "https://khargone.nic.in/en/scheme/indira-gandhi-national-disabled-pension-scheme/",
      checkedOn: "2026-12-28",
    },
    { url: "https://lsgkerala.gov.in/en/welfarepension/ipcp", checkedOn: "2026-08-19" },
    {
      url: "https://cag.gov.in/uploads/download_audit_report/2023/9-Chapter-5-065841f5b984d23.19476782.pdf",
      checkedOn: "2026-12-26",
    },
  ],
  criteria: [
    {
      id: "bpl",
      describe: "Your household is on the BPL (Below Poverty Line) list",
      test: (a) => a.rationCard === "antyodaya" || a.rationCard === "priority",
      withinReach: () => true,
    },
    {
      id: "hasDisabilityCertificate",
      describe: "You hold a disability certificate",
      test: (a) => a.hasDisability === true,
    },
    {
      id: "percent40",
      describe: "Your disability certificate shows 40% or more",
      // Someone without a certificate already fails the rule above.
      test: (a) => !a.hasDisability || (a.disabilityPercent ?? 0) >= 40,
      withinReach: () => true,
    },
    {
      id: "age18",
      describe: "You are 18 years old or above",
      test: (a) => a.ageYears >= 18,
    },
  ],
};

export default scheme;
