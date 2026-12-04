import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { TRANSLATIONS } from "../data/translations.js";

const LANG_STORAGE_KEY = "atelier_lang_v1";

function loadInitialLang() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === "en" || saved === "id") return saved;
  } catch {
    // ignore storage errors
  }
  return "en";
}

const LanguageContext = createContext(null);

/**
 * Provides bilingual (English / Indonesian) state and translation helpers across the app.
 */
export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(loadInitialLang);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
      document.documentElement.lang = lang;
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const t = useCallback(
    (key, fallback = "") => {
      const parts = key.split(".");
      let current = TRANSLATIONS[lang];
      for (const part of parts) {
        if (current && typeof current === "object" && part in current) {
          current = current[part];
        } else {
          current = undefined;
          break;
        }
      }
      if (current !== undefined) return current;

      // Fallback to English if missing in selected language
      let enVal = TRANSLATIONS.en;
      for (const part of parts) {
        if (enVal && typeof enVal === "object" && part in enVal) {
          enVal = enVal[part];
        } else {
          enVal = undefined;
          break;
        }
      }
      return enVal !== undefined ? enVal : fallback || key;
    },
    [lang]
  );

  const pick = useCallback(
    (enText, idText) => {
      if (enText && typeof enText === "object" && !Array.isArray(enText)) {
        return enText[lang] ?? enText.en ?? "";
      }
      return lang === "id" ? (idText ?? enText) : enText;
    },
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, pick }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
