import type { ThemeConfig } from './types';
export declare const checkIsInternalJutroTheme: (config: ThemeConfig | undefined) => boolean;
export declare const checkIsInternalJutroThemeFormat: (config?: ThemeConfig) => boolean;
export declare const removeElement: (id: string) => void;
export declare const addLinkElement: (id: string, href: string) => void;
export declare const maybeAddOverrideFor: (name: string, value?: string) => void;
export declare const getThemeRootClass: (className?: string) => string[];
