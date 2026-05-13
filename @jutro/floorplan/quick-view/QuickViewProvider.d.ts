import React from 'react';
import type { QuickViewContainerContextValue, QuickViewContextValue } from './types';
export declare const QuickViewContainerContext: React.Context<QuickViewContainerContextValue | null>;
export declare const QuickViewContext: React.Context<QuickViewContextValue | null>;
type QuickViewProviderProps = {
    children?: React.ReactNode;
};
export declare const QuickViewProvider: React.FC<QuickViewProviderProps>;
export declare const useQuickViewInternal: () => QuickViewContextValue;
export declare const useQuickViewContainer: () => QuickViewContainerContextValue;
export {};
