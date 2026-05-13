import React, { JSX } from 'react';
import { WrappedComponentProps } from 'react-intl';
import type { G11nStore } from './store/types';
import { IntlProviderProps } from './IntlProvider';
/**
 * A GlobalizationProvider that can be placed in the app component hierarchy.
 *
 * @returns {Function} Locale Provider component
 */
export declare function withIntl<T extends WrappedComponentProps>(ComponentToWrap: React.ComponentType<T>): React.ComponentType<Omit<T, 'intl'>>;
/**
 * A GlobalizationProvider that can be placed in the app component hierarchy.
 */
export declare const GlobalizationProvider: {
    (props: GlobalizationProviderProps): JSX.Element;
    displayName: string;
    propTypes: React.WeakValidationMap<GlobalizationProviderProps>;
};
export type GlobalizationProviderProps = {
    id?: string;
    defaultMessage?: string;
    messages?: Record<string, string>;
    intlTextComponent?: IntlProviderProps['textComponent'];
    translatorProvider?: React.ComponentType;
    children?: React.ReactNode;
    store?: G11nStore;
};
