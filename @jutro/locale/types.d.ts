import type { ReactNode } from 'react';
import type { IntlMessageObject } from '@jutro/prop-types';
export type TranslatorArgs = Record<string, ReactNode | ((chunk: string) => ReactNode)>;
export interface Translator {
    (key?: string | IntlMessageObject | {
        id: string;
        defaultMessage: string;
    } | null, args?: TranslatorArgs): string;
    (key?: undefined, args?: Record<string, string>): undefined;
    (key?: ReactNode, args?: Record<string, string>): ReactNode;
}
export type LocaleConfig = {
    availableLanguages?: Array<string>;
    availableLocales?: Array<string>;
    defaultCountryCode?: string;
    defaultCurrency?: string;
    defaultTimeZone?: string;
    preferredLanguage?: string;
    preferredLocale?: string;
};
