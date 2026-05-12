import React, { ReactNode } from 'react';
import type { Translator } from './types';
type TranslatorProviderProps = {
    children: ReactNode;
};
/**
 * @type {React.ContextType}
 */
export declare const TranslatorContext: React.Context<Translator>;
export declare const TranslatorProvider: React.FC<TranslatorProviderProps>;
export declare const useTranslator: () => Translator;
export declare const withTranslator: (ComponentToWrap: React.ComponentType) => React.ComponentType;
export {};
