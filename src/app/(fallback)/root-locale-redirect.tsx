"use client";

import { useEffect } from "react";
import Link from "next/link";

const supportedLocales = new Set(["pt", "en", "es"]);

function getFallbackLocale() {
  const cookieLocale = document.cookie
    .split("; ")
    .find((cookie) => cookie.startsWith("NEXT_LOCALE="))
    ?.split("=")[1];

  if (cookieLocale && supportedLocales.has(cookieLocale)) {
    return cookieLocale;
  }

  const browserLocale = navigator.language.toLowerCase().split("-")[0];
  return supportedLocales.has(browserLocale) ? browserLocale : "pt";
}

export function RootLocaleRedirect() {
  useEffect(() => {
    window.location.replace(`/${getFallbackLocale()}`);
  }, []);

  return (
    <main className="grid min-h-screen place-items-center bg-[#05070d] px-6 text-center text-slate-200">
      <div>
        <p className="text-sm text-slate-400">Carregando portfólio...</p>
        <Link
          href="/pt"
          className="mt-4 inline-block text-sm font-medium text-blue-300 hover:text-blue-200"
        >
          Continuar em português
        </Link>
      </div>
    </main>
  );
}
