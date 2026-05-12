import type { Mutate, StoreApi } from 'zustand/vanilla';
export type G11nData = {
    locale: string;
    language: string;
    currency: string;
    timeZone: string;
    country: string;
    languages: Array<string>;
    locales: Array<string>;
};
export type G11nState = G11nData & {
    setLocale: (locale: string) => void;
    setLanguage: (language: string) => void;
    setCurrency: (currency: string) => void;
    setTimeZone: (timeZone: string) => void;
    setCountry: (country: string) => void;
    setLocales: (locales: Array<string>) => void;
    setLanguages: (languages: Array<string>) => void;
};
export type G11nStore = Mutate<StoreApi<G11nState>, [
    ['zustand/subscribeWithSelector', never]
]>;
