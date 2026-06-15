import type { NextRequest } from "next/server";
import { isLocale, type Locale } from "./routing";

export const SPANISH_COUNTRIES = [
  "ES", "MX", "AR", "CL", "CO", "PE", "VE", "EC", "BO", "PY",
  "UY", "CR", "PA", "GT", "HN", "SV", "NI", "DO", "CU", "PR", "GQ",
] as const;

const spanishCountries = new Set<string>(SPANISH_COUNTRIES);

function localeFromLanguage(value: string | null): Locale | undefined {
  if (!value) return;

  for (const item of value.split(",")) {
    const language = item.split(";")[0]?.trim().toLowerCase();
    if (!language) continue;
    const base = language.split("-")[0];
    if (isLocale(base)) return base;
  }
}

export function detectLocale(request: NextRequest): Locale {
  const cookieLocale = request.cookies.get("NEXT_LOCALE")?.value;
  if (cookieLocale && isLocale(cookieLocale)) return cookieLocale;

  const country = (
    request.headers.get("x-vercel-ip-country") ??
    request.headers.get("cf-ipcountry")
  )?.toUpperCase();

  if (country === "BR") return "pt";
  if (country && spanishCountries.has(country)) return "es";
  if (country) return "en";

  const languageLocale = localeFromLanguage(
    request.headers.get("accept-language"),
  );
  if (languageLocale) return languageLocale;

  const hostname = request.nextUrl.hostname;
  return hostname === "localhost" || hostname === "127.0.0.1" ? "pt" : "en";
}
