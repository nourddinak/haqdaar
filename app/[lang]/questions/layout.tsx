import type { Metadata } from "next";
import type { ReactNode } from "react";
import { siteMetadata } from "@/app/SiteLayout";
import { t } from "@/content/i18n";
import { SITE_URL } from "@/lib/config";
import { LANGUAGES } from "@/lib/languages";

/** The page is a client component, which cannot set its own title. The tagline loses its full stop. */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return {
    ...siteMetadata(lang, t(lang, "app.tagline").replace(/[.।۔]$/, "")),
    alternates: {
      languages: {
        ...Object.fromEntries(
          LANGUAGES.map(({ code }) => [code, `${SITE_URL}/${code}/questions/`]),
        ),
        "x-default": `${SITE_URL}/`,
      },
    },
  };
}

export default function QuestionsLayout({ children }: { children: ReactNode }) {
  return children;
}
