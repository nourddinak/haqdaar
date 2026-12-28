import { ArrowRight, BadgeCheck } from "lucide-react";
import { pageHref } from "@/lib/config";
import { LANGUAGES } from "@/lib/languages";

/**
 * Choosing a language is the first step of the product, not a link to a step, so this grid
 * is the page's centrepiece rather than a footnote under the copy.
 *
 * Each tile carries the language in its own script at full size and its English name
 * beneath, muted — the second line is for the younger relative or clerk helping an elderly
 * user, who may not read the script but will recognise "Malayalam".
 *
 * The grid tops out at four columns, not five or six. Thirteen tiles across five columns
 * leaves a three-tile orphan row that reads as a mistake; four gives 4/4/4/1, and the
 * single tile on the last row is English, which is the one language a reader who has not
 * found their own script will fall back to — so the odd tile out is the useful one.
 */
export default function LanguageGrid({
  verifiedLabel,
  className = "",
}: {
  verifiedLabel: string;
  className?: string;
}) {
  return (
    <ul
      className={`grid grid-cols-2 items-stretch gap-3 sm:grid-cols-3 lg:grid-cols-4 ${className}`}
    >
      {LANGUAGES.map((lang) => (
        <li key={lang.code}>
          <a
            href={pageHref(`/${lang.code}/questions/`)}
            lang={lang.code}
            dir={lang.rtl ? "rtl" : "ltr"}
            className="card pop group relative flex h-full min-h-[6rem] flex-col items-center justify-center gap-1 px-2 py-5 text-center no-underline sm:px-4"
          >
            {lang.nativeSpeakerReviewed && (
              <span
                className="absolute end-2.5 top-2.5 text-accent"
                title={verifiedLabel}
                aria-label={verifiedLabel}
              >
                <BadgeCheck aria-hidden="true" className="size-[1.25rem]" strokeWidth={2} />
              </span>
            )}
            {/*
              The phone's own font: the web fonts are 900 KB for these thirteen words. The size
              follows the width of a phone, or "മലയാളം" is wider than its tile.
            */}
            <span className="font-system text-[min(var(--text-2xl),6.6vw)] font-bold leading-tight text-text">
              {lang.nativeLabel}
            </span>
            <span
              lang="en-IN"
              dir="ltr"
              className="relative text-sm leading-tight text-text-faint"
            >
              {lang.englishName}
              {/*
                The arrow appears on hover on a pointer device and is simply absent on a
                touch screen, where there is no hover state to reveal it and the whole tile
                is already the tap target. It is positioned beside the name, so that the hidden
                arrow does not push the name off centre.
              */}
              <ArrowRight
                aria-hidden="true"
                className="absolute start-full top-1/2 ms-1 size-[1rem] -translate-y-1/2 opacity-0 transition-opacity group-hover:opacity-100 rtl:rotate-180"
                strokeWidth={2.5}
              />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
