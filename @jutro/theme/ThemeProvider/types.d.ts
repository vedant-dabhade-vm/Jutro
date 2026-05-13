export type ThemeConfig = {
    name: string;
    baseTheme?: string;
    rootStyle?: string | Record<string, string>;
    styleOverrides?: string;
    variableOverrides?: string;
    internalTheme?: boolean;
    dropTarget?: string;
    componentStyles?: unknown;
    tokens?: {
        'input-path'?: string;
        'output-file-name'?: string;
    };
};
export type ThemeContextValue = {
    config?: ThemeConfig;
    rootElement: HTMLElement | null;
    name: string;
    switchTheme: (newConfig: ThemeConfig) => void;
};
export {};
