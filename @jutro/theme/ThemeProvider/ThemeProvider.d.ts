import React from 'react';
import type { ThemeConfig } from './types';
export type ThemeProviderProps = {
    initialConfig?: ThemeConfig;
    className?: string;
    applyLocally?: boolean;
};
export declare const ThemeProvider: React.FC<React.PropsWithChildren<ThemeProviderProps>>;
