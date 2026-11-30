import React, { createContext, useContext, useState, useEffect } from 'react';
import { VoiceLanguage } from '../types';
import { translations, TranslationDict } from '../i18n/translations';

interface LanguageContextType {
  language: VoiceLanguage;
  setLanguage: (lang: VoiceLanguage) => void;
  t: TranslationDict;
}

const STORAGE_KEY = 'fixvox_lang';

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<VoiceLanguage>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'ta-IN' || saved === 'en-IN') {
        return saved;
      }
    } catch (e) {
      console.warn('Could not read language from localStorage:', e);
    }
    return 'en-IN';
  });

  const setLanguage = (lang: VoiceLanguage) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      console.warn('Could not save language to localStorage:', e);
    }
    document.documentElement.lang = lang === 'ta-IN' ? 'ta' : 'en';
  };

  useEffect(() => {
    document.documentElement.lang = language === 'ta-IN' ? 'ta' : 'en';
  }, [language]);

  const t = translations[language] || translations['en-IN'];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
