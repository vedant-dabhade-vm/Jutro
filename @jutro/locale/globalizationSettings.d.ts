export type LanguageChange = {
    language: string;
    languageChanged: boolean;
    locale?: string;
    localeChanged?: boolean;
};
export type LocaleChange = {
    language?: string;
    languageChanged?: boolean;
    locale: string;
    localeChanged: boolean;
};
export type GlobalizationChange = LanguageChange | LocaleChange | (LanguageChange & LocaleChange);
export type GlobalizationSettings = {
    getAvailableLanguages: () => Array<string>;
    getAvailableLocales: () => Array<string>;
    getPreferredLanguage: () => string;
    getPreferredLocale: () => string;
    getDefaultCountryCode: () => string;
    getDefaultCurrency: () => string;
    getDefaultTimeZone: () => string;
    onGlobalizationChange?: (change: GlobalizationChange) => void;
};
