import { createContext, useContext, useMemo } from 'react';
import { translations, getCountryName } from '../i18n/translations';

const I18nContext = createContext(null);

export function I18nProvider({ language, country, children }) {
  const value = useMemo(() => {
    const t = translations[language] || translations.fr;
    const countryName = country ? getCountryName(country, language) : '';
    return { t, language, country, countryName };
  }, [language, country]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
