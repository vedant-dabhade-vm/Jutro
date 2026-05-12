import React from 'react';
import type { LoaderType, OnLoadType } from './MessagesLoader';
/**
 * A version of MessagesLoader that is connected to the LanguageContext in the React tree.
 *
 * @param defaultLanguage - the language to use in case no language is returned from the context
 * @param loaders - the language loader functions array
 * @param onLoad - callback to call after messages have been loaded
 */
export declare const GlobalizationMessages: React.FC<{
    loaders: LoaderType[];
    onLoad: OnLoadType;
}>;
