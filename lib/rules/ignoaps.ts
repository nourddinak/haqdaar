import type { Scheme } from "@/lib/rules/types";

/**
 * Source of every value in this file: see `sources` below.
 *
 * Criteria omitted for lack of an official source:
 * - No land/asset ceiling. The Oct-2014 central guidelines mention a
 *   "5+ acres of land or a four-wheeler" exclusion only inside a narrower
 *   clause about priority processing for AIDS-affected BPL widows — it is
 *   not restated anywhere as a general IGNOAPS rule, so it is not encoded.
 * - No "already receives another pension" or "income-tax payer" exclusion.
 *   Both are repeated on aggregator sites but do not appear in the official
 *   guidelines or FAQ.
 *
 * State variation: Maharashtra's state portal (sjsa.maharashtra.gov.in)
 * bundles IGNOAPS with its own state top-up scheme (Shravanbal Seva) and
 * presents an effective age start of 65. The Ministry's own guidelines and
 * the live nsap.dord.gov.in portal both state 60 — that is what is encoded
 * here; the Maharashtra variation is called out in `commonRejections`.
 *
 * On 14 October 2026 the Cabinet renamed the scheme "Pradhan Mantri Vridhavastha Pension
 * Yojana" and kept its rules unchanged (DD News, cited below).
 */
const scheme: Scheme = {
  id: "ignoaps",
  name: "Indira Gandhi National Old Age Pension Scheme (IGNOAPS)",
  authority: "central",
  benefitHeadline: "₹200–₹500 a month",
  benefit:
    "A monthly pension of ₹200 from age 60 up to 79, rising to ₹500 a month from age 80. " +
    "Many states add a top-up on top of this amount — ask your local office what your state pays.",
  documents: [
    "Proof of age (Aadhaar, voter ID, or birth certificate — or an age certificate from a government hospital if none of these exist)",
    "BPL certificate or proof that your name is on the BPL list",
    "Address proof",
    "Bank or post office account details",
  ],
  office:
    "Apply through your Gram Panchayat (rural areas) or Municipality (urban areas); applications are verified locally and approved at Block or Municipality level.",
  commonRejections: [
    "Your name is not on your area's BPL list — this is checked against the official list, not against your ration card alone.",
    "Existing pensions can be stopped after annual re-verification for reasons such as death, moving away, or no longer being on the BPL list.",
    "In Maharashtra, the state scheme is bundled with a separate top-up and its page states an age start of 65 — the central pension itself still starts at 60, so ask locally if you are 60-64.",
    "The office may use the new name, Pradhan Mantri Vridhavastha Pension Yojana. It is the same pension.",
  ],
  stateTopUpPossible: true,
  sources: [
    {
      url: "https://nsap.dord.gov.in/Guidelines/nsap_guidelines_oct2014.pdf",
      checkedOn: "2026-08-19",
    },
    { url: "https://nsap.dord.gov.in/circular.do?method=faq", checkedOn: "2026-08-19" },
    { url: "https://nsapdemo.nic.in/ignoapsNsapV3.jsp", checkedOn: "2026-08-19" },
    {
      url: "https://ddnews.gov.in/en/cabinet-approves-rs-53428-crore-social-assistance-programme-expands-disability-pension-eligibility/",
      checkedOn: "2026-12-28",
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
      id: "age60",
      describe: "You are 60 years old or above",
      test: (a) => a.ageYears >= 60,
      withinReach: (a) => a.ageYears >= 57,
    },
  ],
};

export default scheme;
