import { createContext, useContext, createElement } from "react";
import en from "./en";
import ar from "./ar";

export const DICTS = { en, ar };
const LangCtx = createContext(en);

export const LangProvider = ({ lang, children }) => createElement(LangCtx.Provider, { value: DICTS[lang] || en }, children);
export const useT = () => useContext(LangCtx);

// Prefix an internal path for the current language: "/" → "/ar", "/about" → "/ar/about"
export const usePath = () => {
  const t = useT();
  return (p) => (t.prefix ? (p === "/" ? t.prefix : t.prefix + p) : p);
};

// Same page in the other language
export const otherLangPath = (pathname) =>
  pathname === "/ar" || pathname.startsWith("/ar/") ? pathname.replace(/^\/ar/, "") || "/" : pathname === "/" ? "/ar" : `/ar${pathname}`;
