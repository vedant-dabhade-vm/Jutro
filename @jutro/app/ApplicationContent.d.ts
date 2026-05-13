import React from 'react';
import type { ModalFunctions, ModalNextEmitterType, ToastTrigger } from '@jutro/components';
import { IntlMessageShape } from '@jutro/prop-types';
export type ApplicationContentProps = {
    mainComponent: React.ElementType;
    mainComponentProps?: Record<string, unknown>;
    disableToastProvider?: boolean;
    toastTrigger?: ToastTrigger;
    disableModalProvider?: boolean;
    modalEmitter: ModalNextEmitterType;
    modalFunctions?: ModalFunctions;
    loaderComponent: React.ElementType;
    isAuthenticated: boolean;
    hideSkipNavigation?: boolean;
    appName: IntlMessageShape;
};
export declare const ApplicationContent: React.NamedExoticComponent<ApplicationContentProps>;
