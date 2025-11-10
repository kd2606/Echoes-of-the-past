import { createContext, useContext, useState, ReactNode } from 'react';
import { translations, languages, LanguageCode } from './translations';

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: string) => string;
  languages: typeof languages;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    // Check localStorage first
    const savedLang = localStorage.getItem('language') as LanguageCode;
    if (savedLang && languages[savedLang]) return savedLang;
    
    // Check browser language
    const browserLang = navigator.language.split('-')[0] as LanguageCode;
    if (languages[browserLang]) return browserLang;
    
    // Default to English
    return 'en';
  });

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
    
    // Update HTML lang attribute
    document.documentElement.lang = lang;
  };

  const t = (key: string): string => {
    const translation = translations[language]?.[key];
    if (translation) return translation;
    
    // Fallback to English
    const fallback = translations.en[key];
    if (fallback) return fallback;
    
    // Return key if no translation found
    return key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, languages }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
