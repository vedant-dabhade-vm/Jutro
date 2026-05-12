import React from 'react';
import { IntlConfig, IntlShape as IntlReactShape } from 'react-intl';
export type IntlShape = Pick<IntlReactShape, 'formatMessage' | 'locale' | 'messages' | 'defaultLocale' | 'textComponent' | 'formatNumber' | 'formatDisplayName' | 'formatDate' | 'formatList' | 'formatters'> & {
    id?: string;
    defaultMessage?: string;
    defaultLanguage?: string;
};
export declare const IntlContext: React.Context<IntlShape | undefined>;
export type IntlProviderProps = Pick<IntlConfig, 'locale'> & Partial<Pick<IntlConfig, 'defaultLocale' | 'messages' | 'textComponent'>> & {
    children?: React.ReactNode;
};
export declare const IntlProvider: React.FC<IntlProviderProps>;
