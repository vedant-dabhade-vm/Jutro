import React from 'react';
import type { IntlConfig } from 'react-intl';
import { type ThemeConfig } from '@jutro/theme';
import type { G11nStore } from '@jutro/locale';
import type { ModalFunctions, ModalNextEmitterType } from '../widgets/modal-next/types';
import type { ToastTrigger } from '../widgets/Toast/types';
export type JutroProviderProps = {
    theme?: {
        config?: ThemeConfig;
        className?: string;
    };
    g11n?: {
        messages?: Record<string, string>;
        intlTextComponent?: IntlConfig['textComponent'];
        store?: G11nStore;
    };
    toast?: {
        trigger?: ToastTrigger;
    };
    modal?: {
        emitter?: ModalNextEmitterType;
        functions?: ModalFunctions;
    };
    children: React.ReactNode;
};
export declare const JutroProvider: React.FC<JutroProviderProps>;
