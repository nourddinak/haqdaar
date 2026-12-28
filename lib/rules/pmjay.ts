import type { Scheme } from "@/lib/rules/types";

/**
 * Source of every value in this file: see `sources` below.
 *
 * On `commonRejections`: this scheme's research note recorded the
 * rejection-reasons row as NOT FOUND — no government page publishes a list
 * of why PM-JAY applications are turned away. The reasons below are
 * therefore DERIVED from rows that WERE verified — the SECC-2011 basis of
 * under-70 eligibility, and the CGHS/ECHS/CAPF overlap — rather than
 * quoted from a published rejection list. They are written as things to
 * check and ask about, and must not be read, or presented, as an official
 * enumeration.
 *
 * Criteria omitted for lack of an official source:
 * - No criterion for under-70 base eligibility. That rests on SECC 2011
 *   deprivation criteria (rural) or occupational categories (urban), which
 *   this form does not collect. Inferring it from ration-card category
 *   would be inventing a rule the government does not state — this is
 *   deliberately NOT done. The single criterion here is the income-
 *   independent 70+ expansion (Ayushman Vay Vandana), which is fully
 *   verified. Under-70 users always land in "near miss" with guidance to
 *   check their name at a Common Service Centre or empanelled hospital.
 */
const scheme: Scheme = {
  id: "pmjay",
  name: "Ayushman Bharat PM-JAY — Ayushman Vay Vandana Card (age 70+)",
  authority: "central",
  benefitHeadline: "₹5 lakh a year",
  benefit:
    "Free health cover of up to ₹5 lakh a year for hospital treatment, for people aged 70 or " +
    "above, regardless of income. If more than one person in your family is 70 or above, they " +
    "share this amount. If your family already has PM-JAY cover, this is extra, and members " +
    "under 70 do not share it. Cashless treatment is available at any empanelled hospital " +
    "across the country.",
  documents: [
    "To get the card: your Aadhaar card. No other document is needed.",
    "For treatment: your Ayushman Vay Vandana card and Aadhaar card. Some hospitals also ask for a copy of your ration card.",
  ],
  office:
    "Register at your nearest empanelled hospital, self-register on the Ayushman App or beneficiary.nha.gov.in, or get help at a Common Service Centre (CSC) or a Pradhan Mantri Arogya Mitra (PMAM) kiosk at a public hospital. Helpline: 14555.",
  commonRejections: [
    "If you are under 70, PM-JAY eligibility depends on a national deprivation list (SECC 2011), not your income — check your name at a Common Service Centre or an empanelled hospital.",
    "If your family already has CGHS, ECHS, or Ayushman CAPF cover, you must choose between that scheme and PM-JAY. You can choose only once.",
  ],
  stateTopUpPossible: true,
  sources: [
    {
      url: "https://cdnbbsr.s3waas.gov.in/s3169779d3852b32ce8b1a1724dbf5217d/uploads/2024/11/20241104222942183.pdf",
      checkedOn: "2026-12-28",
    },
    {
      url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2053881",
      checkedOn: "2026-12-28",
    },
    {
      url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2082288&reg=3&lang=2",
      checkedOn: "2026-08-19",
    },
    {
      url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2203007&reg=3&lang=2",
      checkedOn: "2026-08-19",
    },
    {
      url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2149693&reg=3&lang=2",
      checkedOn: "2026-08-19",
    },
    {
      url: "https://aiimsbhubaneswar.nic.in/schemes/ayushman-bharat-pm-jay/",
      checkedOn: "2026-08-19",
    },
    {
      url: "https://cdnbbsr.s3waas.gov.in/s3169779d3852b32ce8b1a1724dbf5217d/uploads/2024/06/202406191771462369.pdf",
      checkedOn: "2026-08-19",
    },
  ],
  criteria: [
    {
      id: "age70",
      describe: "You are 70 years old or above",
      test: (a) => a.ageYears >= 70,
      withinReach: () => true,
    },
  ],
};

export default scheme;
