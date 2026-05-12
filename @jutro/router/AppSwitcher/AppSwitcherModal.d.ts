import React, { ReactElement } from 'react';
import { IntlMessageShape } from '@jutro/prop-types';
type ResolveFunc = () => void;
type AppSwitcherModalPropTypes = {
    /**
     * If true, the modal is open
     */
    isOpen?: boolean;
    /**
     * Callback function called when the modal is closed
     */
    onResolve?: ResolveFunc;
    /**
     * Title displayed in the modal header
     */
    title?: IntlMessageShape;
    /**
     * Function which takes the 'onRouteClick' callback and returns an AppSwitcher
     */
    renderAppSwitcher?: (onResolve?: ResolveFunc) => ReactElement;
};
/**
 * Modal wrapper for AppSwitcher
 */
export declare const AppSwitcherModal: React.FC<AppSwitcherModalPropTypes>;
export {};
