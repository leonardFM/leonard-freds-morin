"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { en, id, type Dict } from "./strings";

type Locale = "en" | "id";

const LocaleContext = createContext<{
  lang: Locale;
  setLang: (l: Locale) => void;
  t: Dict;
}>({ lang: "en", setLang: () => {}, t: en });

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Locale>("en");

  useEffect(() => {
    const stored = localStorage.getItem("lang");
    if (stored === "en" || stored === "id") setLang(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = {
    lang,
    setLang: (l: Locale) => {
      setLang(l);
      localStorage.setItem("lang", l);
    },
    t: lang === "en" ? en : id,
  };

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocalization() {
  return useContext(LocaleContext);
}