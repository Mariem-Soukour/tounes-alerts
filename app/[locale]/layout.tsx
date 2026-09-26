import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import { ar, en, fr } from "@/messages";

const locales = ["ar", "fr", "en"] as const;
const messagesByLocale = { ar, fr, en } as const;

export const metadata: Metadata = {
  title: "Tounes Alerts",
  description: "Crowdsourced infrastructure incident map for Tunisia",
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const supported = locales.includes(locale as (typeof locales)[number]);

  if (!supported) {
    notFound();
  }

  const messages = messagesByLocale[locale as keyof typeof messagesByLocale] ?? messagesByLocale.ar;

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div dir={locale === "ar" ? "rtl" : "ltr"} className="min-h-screen bg-slate-950 text-slate-50">
        <div className="mx-auto max-w-[1600px]">{children}</div>
      </div>
    </NextIntlClientProvider>
  );
}
