# IGNDPS — research findings
Researched: 2026-08-19

## Note on primary source access
`nsap.nic.in` (the scheme's own portal, including `https://nsap.nic.in/Guidelines/dps.pdf`, the
central guideline PDF, and `https://nsap.nic.in/circular.do?method=faq`) was **unreachable** from
this environment on every attempt (DNS resolution failure, `getaddrinfo ENOTFOUND nsap.nic.in`),
including via plain HTTP. `myscheme.gov.in` scheme pages (`igndpschh`, `igndpsp`) loaded but are
JavaScript-rendered single-page apps — the fetched HTML contained only nav/footer chrome, no
scheme content, so they contributed nothing usable. Because of this, the findings below are built
from state- and district-government mirrors of the same central NSAP scheme (`.gov.in` and
`.nic.in` domains — Maharashtra, Gujarat, Madhya Pradesh, Jharkhand, Kerala, Mizoram, Nagaland),
which independently restate the central guidelines for their jurisdictions. Where these mirrors
agree closely, confidence is high. Where they diverge, both values are recorded below as a
conflict rather than picking a winner.

## Correction, 2026-12-26
The current rule is **18 and above**, ₹300 a month up to 79 and ₹500 a month from 80.

- https://www.pib.gov.in/PressReleasePage.aspx?PRID=2187327 — Press Information Bureau backgrounder on NSAP, November 2025: people "aged between 18 and 79 years who have severe or multiple disabilities" and live below the poverty line receive "Rs. 300 per month"; those "80 years and above receive Rs. 500 per month". This matches the state pages below.

Between August and December 2026 the rule file encoded 18–59, from the home page of
nsap.dord.gov.in as read in August 2026. That site timed out when re-checked in December, so
its current text is unknown. PIB is more recent and agrees with the states, so it wins.

**A change is pending. Re-check this scheme first.** On 14 October 2026 the Cabinet approved
(https://ddnews.gov.in/en/cabinet-approves-rs-53428-crore-social-assistance-programme-expands-disability-pension-eligibility/ ; https://newsonair.gov.in/cabinet-approves-53428-crore-rupees-for-social-security-net/):

- a new name, "Pradhan Mantri Divyangjan Pension Yojana";
- ₹375 a month up to 79 and ₹625 a month from 80;
- a disability level of 40% instead of 80%;
- no minimum age;
- guidelines to be issued and implemented within three months.

No published guidelines were found on 2026-12-26, so the change is described to the user but
not encoded as in force.

## Below 40% (checked 2026-12-28)
The rule file asks for a certificate that shows 40% or more. No source gives the pension below that
level: the Cabinet decision lowers it "from 80% to the benchmark disability level of 40%", the
Khargone page (https://khargone.nic.in/en/scheme/indira-gandhi-national-disabled-pension-scheme/)
says "80 percent or more", and Kerala's page says "more than 40%". Someone below 40% is told that
they are close, not that the scheme does not apply, because not every state's own rule was checked.
Levels from 40% to 79% are not turned away, since the change to 40% has been approved.

## At age 80 (checked 2026-12-26)
The amount is confirmed: ₹500 a month. Which pension it is paid under is **not** settled, so
the card tells people aged 80 or over to ask the office.

- NSAP Programme Guidelines, Ministry of Rural Development, October 2014: "After attaining the age of 80 years, the beneficiary will get Rs.500/- per month", with no mention of moving to another scheme. The live copy (https://nsap.dord.gov.in/Guidelines/nsap_guidelines_oct2014.pdf) timed out, so an archived copy of the official file was read: https://web.archive.org/web/2018/http://nsap.nic.in/Guidelines/nsap_guidelines_oct2014.pdf
- https://static.mygov.in/archive/mygov/en/public/task/logo-national-social-assistance-programme-nsap/index.html — MyGov: "After attaining the age of 80 years, the beneficiaries are shifted to IGNOAPS".
- https://cag.gov.in/uploads/download_audit_report/2023/9-Chapter-5-065841f5b984d23.19476782.pdf — Comptroller and Auditor General, audit of Jharkhand, section 5.3: all beneficiaries "should be shifted to IGNOAPS (80 years and above)".

## Sources fetched
- https://sjsa.maharashtra.gov.in/en/scheme/indira-gandhi-national-disability-pension-scheme/ — Maharashtra Social Justice & Special Assistance Dept scheme page — age 18–79, central ₹300/month, state top-up (Sanjay Gandhi Niradhar Anudan Yojana ₹1,200), application via Collector's/Tehsildar's Office / Talathi Office
- https://patan.nic.in/scheme/indira-gandhi-national-disability-pension-schemeigndps/ — Patan district (Gujarat) government scheme page — age 18–79, disability "80 percent or higher", BPL condition, central ₹300 + state ₹700, application via VCE (rural) / District Social Security Officer (urban)
- https://khargone.nic.in/en/scheme/indira-gandhi-national-disabled-pension-scheme/ — Khargone district (Madhya Pradesh) government scheme page — age 18–79, "District Medical Board issued certificate of severe disability of 80 percent or more", BPL family list requirement, central ₹200/month (stated "as of March 2019") + state ₹400 = ₹600 total, full documents list, application via Gram/Janpad Panchayat or Municipality, scheme start date 1 April 2009
- https://sehore.nic.in/en/scheme/indira-gandhi-national-disabled-pension-scheme/ — Sehore district (Madhya Pradesh) government scheme page — age 18–79, "80% severe and multiple disabilities", BPL card requirement, ₹600/month total (not broken into central/state), documents list, application via Gram/Janpad Panchayat or Municipal Corporation/Municipality/Nagar Panchayat, scheme date 01/08/2009
- https://dsw.nagaland.gov.in/about-the-national-social-assistance-programme-nsap/ — Nagaland Directorate of Social Welfare NSAP overview page — age "18 years and above", "more than 80% disability", "living below poverty line", ₹300/month rising to ₹500/month at age 80
- https://socialwelfare.mizoram.gov.in/page/indira-gandhi-national-disability-pension-scheme-igndps — Mizoram Directorate of Social Welfare scheme page — age "18 years and above" (no upper bound stated), central ₹300 (₹500 at 80+) + state ₹1,000 top-up, no disability %, BPL, documents, or exclusions stated
- https://lsgkerala.gov.in/en/welfarepension/ipcp — Kerala Local Self Government Dept, "Indira Gandhi National Disabled Pension Scheme – Physically Challenged Persons" page — states disability threshold "more than 40% incapability", annual family income ceiling ₹100,000, explicit exclusions (other social welfare pensions, habitual begging, admission to a poor home), medical certificate of disability requirement, application via Grama Panchayat/Municipality/Corporation Secretary, ₹1,100/month (as of 01/04/2017) — **this diverges sharply from the 80% threshold and BPL-list condition used elsewhere; treated as a conflicting/possibly-different scheme, see below**
- https://chaibasa.nic.in/social-security-cell/ — West Singhbhum district (Jharkhand) government Social Security Cell page — age 18–79, "severe and multiple disabilities" (no % given on this page), alternative income-ceiling condition (₹7,995/yr rural, ₹9,974/yr urban) in addition to BPL, ₹600/month total
- https://gumla.nic.in/social-security-cell/ — Gumla district (Jharkhand) government Social Security Cell page — same figures as Chaibasa (age 18–79, income ceiling ₹7,995 rural / ₹9,974 urban, ₹600/month), District Social Security Cell as local contact point
- https://nsap.nic.in/Guidelines/dps.pdf, https://nsap.nic.in/, https://nsap.nic.in/circular.do?method=faq — the scheme's own central guideline PDF and portal — **attempted, unreachable** (DNS failure), not used as a source
- https://www.myscheme.gov.in/schemes/igndpschh, https://www.myscheme.gov.in/schemes/igndpsp — myScheme portal state scheme pages — **fetched but returned only page chrome (JS-rendered app), no scheme content extracted**

## Verified values
| Item | Value | Source URL |
|---|---|---|
| Age range | 18 to 79 years (stated identically across every state/district source that gave an upper bound) | https://sjsa.maharashtra.gov.in/en/scheme/indira-gandhi-national-disability-pension-scheme/ ; https://patan.nic.in/scheme/indira-gandhi-national-disability-pension-schemeigndps/ ; https://khargone.nic.in/en/scheme/indira-gandhi-national-disabled-pension-scheme/ ; https://sehore.nic.in/en/scheme/indira-gandhi-national-disabled-pension-scheme/ ; https://chaibasa.nic.in/social-security-cell/ ; https://gumla.nic.in/social-security-cell/ |
| Disability threshold | 80% or more, described as "severe disability" / "severe and multiple disabilities". CONFLICT: Kerala's LSG page instead states "more than 40% incapability" — see conflict note below. | 80% figure: https://patan.nic.in/scheme/indira-gandhi-national-disability-pension-schemeigndps/ ; https://khargone.nic.in/en/scheme/indira-gandhi-national-disabled-pension-scheme/ ; https://sehore.nic.in/en/scheme/indira-gandhi-national-disabled-pension-scheme/ ; https://dsw.nagaland.gov.in/about-the-national-social-assistance-programme-nsap/ — 40% figure: https://lsgkerala.gov.in/en/welfarepension/ipcp |
| Income condition | Must be on the BPL (Below Poverty Line) household list. One pair of Jharkhand district sources instead/additionally state an annual income ceiling (₹7,995 rural / ₹9,974 urban) rather than BPL-list membership — recorded as a state-level variant, not the general rule. | BPL-list wording: https://khargone.nic.in/en/scheme/indira-gandhi-national-disabled-pension-scheme/ ; https://sehore.nic.in/en/scheme/indira-gandhi-national-disabled-pension-scheme/ ; https://patan.nic.in/scheme/indira-gandhi-national-disability-pension-schemeigndps/ — income-ceiling variant: https://chaibasa.nic.in/social-security-cell/ ; https://gumla.nic.in/social-security-cell/ |
| Exclusions | NOT FOUND stated as a general central-scheme rule in any source I could fetch. Kerala's LSG page (for its "Indira Gandhi National Disabled Pension Scheme – Physically Challenged Persons") explicitly excludes applicants who: are in receipt of any other Social Welfare pension, have applied for any other Social Welfare pension, resort to habitual begging, or are admitted to a poor home. Given that this same Kerala page also uses a 40% (not 80%) disability threshold, unclear whether this is a Kerala-specific state-scheme rule or the general central rule restated locally — flagged as uncertain. | https://lsgkerala.gov.in/en/welfarepension/ipcp |
| Central benefit amount | ₹300/month (18–79 years), rising to ₹500/month at age 80+. CONFLICT: two Madhya Pradesh district sources give a different figure — Khargone states the central share is ₹200/month "as of March 2019" (plus ₹400 state = ₹600 total); Sehore states ₹600/month total without breaking out the central share; two Jharkhand district sources also give ₹600/month total without a breakdown. It is unclear whether the MP/Jharkhand figures reflect an older, un-updated central rate or are simply quoting the combined total. | ₹300/₹500 figures: https://sjsa.maharashtra.gov.in/en/scheme/indira-gandhi-national-disability-pension-scheme/ ; https://patan.nic.in/scheme/indira-gandhi-national-disability-pension-schemeigndps/ ; https://socialwelfare.mizoram.gov.in/page/indira-gandhi-national-disability-pension-scheme-igndps ; https://dsw.nagaland.gov.in/about-the-national-social-assistance-programme-nsap/ — ₹200 central / ₹600 total figures: https://khargone.nic.in/en/scheme/indira-gandhi-national-disabled-pension-scheme/ ; https://sehore.nic.in/en/scheme/indira-gandhi-national-disabled-pension-scheme/ ; https://chaibasa.nic.in/social-security-cell/ ; https://gumla.nic.in/social-security-cell/ |
| State top-up exists? | Yes — every state/district source fetched confirms a state government top-up on top of the central amount (amounts vary by state; not enumerated here per instructions) | https://sjsa.maharashtra.gov.in/en/scheme/indira-gandhi-national-disability-pension-scheme/ ; https://patan.nic.in/scheme/indira-gandhi-national-disability-pension-schemeigndps/ ; https://khargone.nic.in/en/scheme/indira-gandhi-national-disabled-pension-scheme/ ; https://socialwelfare.mizoram.gov.in/page/indira-gandhi-national-disability-pension-scheme-igndps |
| Documents | Prescribed application form, passport-size photographs, age-proof certificate, disability certificate (District Medical Board — see below), BPL card, Aadhaar/Samagra-style ID, bank passbook/account details | https://khargone.nic.in/en/scheme/indira-gandhi-national-disabled-pension-scheme/ ; https://sehore.nic.in/en/scheme/indira-gandhi-national-disabled-pension-scheme/ |
| Disability certificate issuing authority | "District Medical Board issued certificate of severe disability of 80 percent or more" (stated for Madhya Pradesh's implementation; not confirmed as the universal central-scheme rule since the primary NSAP guideline PDF could not be reached) | https://khargone.nic.in/en/scheme/indira-gandhi-national-disabled-pension-scheme/ |
| Application office | Local self-government body: Gram Panchayat / Janpad Panchayat (rural) or Municipality / Municipal Corporation / Nagar Panchayat (urban) in Madhya Pradesh and Jharkhand sources; Collector's Office / Tehsildar's Office / Talathi Office in Maharashtra; Village Computer Entrepreneur (rural) / District Social Security Officer (urban) in Gujarat; Grama Panchayat / Municipality / Corporation Secretary in Kerala. Pattern: village/town-level local body, varies by state; also available online via UMANG app / NSAP portal. | https://khargone.nic.in/en/scheme/indira-gandhi-national-disabled-pension-scheme/ ; https://sehore.nic.in/en/scheme/indira-gandhi-national-disabled-pension-scheme/ ; https://sjsa.maharashtra.gov.in/en/scheme/indira-gandhi-national-disability-pension-scheme/ ; https://patan.nic.in/scheme/indira-gandhi-national-disability-pension-schemeigndps/ ; https://lsgkerala.gov.in/en/welfarepension/ipcp |
| Common rejections | NOT FOUND on any government source fetched | — |

## Could NOT verify
- **The central NSAP guideline PDF itself (`nsap.nic.in/Guidelines/dps.pdf`) and the NSAP FAQ (`nsap.nic.in/circular.do?method=faq`)** — these are the authoritative primary sources and I tried repeatedly (https and http, direct URL and root domain) but the domain would not resolve (`getaddrinfo ENOTFOUND nsap.nic.in`) from this environment. All values above are therefore sourced from state/district government mirrors of the same scheme rather than the primary document. This is the single biggest gap: none of the mirrored pages could confirm the *exact current* central benefit figure, the precise "severe or multiple disability" defining language, or a general (non-Kerala-specific) exclusions clause.
- **myScheme.gov.in scheme-detail pages for IGNDPS** (`igndpschh`, `igndpsp`, and the `rules.myscheme.gov.in/en/check-eligibility/igndpstn` eligibility-checker page) — these loaded but are JavaScript single-page apps; the fetched HTML contained only navigation/footer chrome with no scheme content, so nothing could be extracted from them.
- **Common rejection reasons from an official source** — searched specifically (including `site:.nic.in` / `site:.gov.in` queries) and found none; every source discussing rejection reasons was a private blog or aggregator (see Unverified section).
- **Whether "80%" is genuinely universal or whether some states legitimately implement IGNDPS at a lower threshold (e.g. Kerala's stated 40%)** — could not resolve this conflict; see conflict note in the table.
- **A single authoritative statement of exclusion rules for the central scheme** (e.g. "cannot simultaneously receive another NSAP pension") — a WebSearch AI summary asserted this pattern, citing a mix of non-government sources (indiafilings.com, Wikiwand) plus government pages (chaibasa.nic.in, gumla.nic.in) as a group, but when I fetched chaibasa.nic.in and gumla.nic.in directly, their content did not actually contain this exclusion language — so it could not be confirmed as coming from a government page and is not recorded as verified.

## Unverified values seen on non-government sources (DO NOT ENCODE)
- **Disability certificate issued by "Chief Medical Officer, Community Health Centre, or Primary Health Centre"** — seen via a WebSearch AI summary citing schemesinindia.in and similar aggregator/blog sites, not a .gov.in/.nic.in page I fetched directly. Only the Khargone (MP) government page's "District Medical Board" language is verified.
- **"IGNDPS launched February 2009"** — seen in multiple non-government summaries (blog.jumpp.finance, sarkarieducation.net, aggregator sites); the only date evidence I could verify directly from a government page was Khargone's "scheme commencement date 1 April 2009" and Sehore's "01/08/2009", which don't agree with each other either, and neither is the primary nsap.nic.in guideline.
- **Rejection reasons: "incomplete application form," "disability certificate not from a recognized medical board," "Aadhaar/bank mismatch," "60% certificate showing Ineligible on NSAP portal for a scheme requiring 80%"** — all from private blogs/aggregators (robobionics.in, indiaautismcenter.org, pw.live, healthnewsreporting.com, sarkarieducation.net, righttoinformation.wiki). None traced to a government source; do not encode as rules.
- **"States provide pension at 40% threshold using state funds" (implying the central scheme itself might accept lower thresholds in some states)** — from a WebSearch AI-generated summary over mixed sources including schemesinindia.in (non-government); not confirmed against a government page other than the Kerala LSG page noted above.
- **Overall pension range "₹500–₹1,500/month" for 80%+ disability BPL cases** — from schemesinindia.in, a non-government aggregator; not used as the central figure (used the per-state government pages instead, which give ₹300/₹500 central or the conflicting ₹200/₹600 figures noted in the table).
