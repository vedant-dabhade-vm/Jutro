import React from 'react';
import type { IntlConfig } from 'react-intl';
import { type G11nStore } from '@jutro/locale';
import type { IntlMessageShape } from '@jutro/prop-types';
import type { LoaderType } from './MessagesLoader';
export type GlobalizedContentProps = {
    appName: IntlMessageShape;
    messageLoader: LoaderType;
    coreMessageLoader: LoaderType;
    intlTextComponent?: IntlConfig['textComponent'];
    children: React.ReactNode;
    store?: G11nStore;
};
export declare const GlobalizedContent: React.NamedExoticComponent<GlobalizedContentProps>;
