import { getRequestConfig } from "next-intl/server";
import { ar, en, fr } from "@/messages";

const messagesByLocale = { ar, fr, en } as const;
const locales = ["ar", "fr", "en"] as const;

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale =
    requested && locales.includes(requested as (typeof locales)[number])
      ? (requested as (typeof locales)[number])
      : "ar";

  return {
    locale,
    messages: messagesByLocale[locale],
  };
});