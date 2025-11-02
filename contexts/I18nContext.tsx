// External modules and React-related imports
import * as Localization from 'expo-localization';
import React, { createContext, useContext, useState } from 'react';
import { IntlProvider } from 'react-intl';

// Application utilities and constants
import { Locale, messages } from '@/locales';

interface I18nContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
}

interface I18nProviderProps {
  children: React.ReactNode;
}

export function I18nProvider({ children }: I18nProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    // Get device locale and extract language code
    const deviceLocale = Localization.getLocales()[0]?.languageCode || 'en';
    // Check if we support the device locale, otherwise default to English
    return deviceLocale in messages ? (deviceLocale as Locale) : 'en';
  });

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
  };

  return (
    <I18nContext.Provider value={{ locale, setLocale }}>
      <IntlProvider locale={locale} messages={messages[locale]} defaultLocale="en">
        {children}
      </IntlProvider>
    </I18nContext.Provider>
  );
}

