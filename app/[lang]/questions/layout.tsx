import type { Metadata } from "next";
import type { ReactNode } from "react";
import { siteMetadata } from "@/app/SiteLayout";
import { t } from "@/content/i18n";

/** The page is a client component, which cannot set its own title. The tagline loses its full stop. */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return siteMetadata(lang, t(lang, "app.tagline").replace(/[.।۔]$/, ""));
}

export default function QuestionsLayout({ children }: { children: ReactNode }) {
  return children;
}
