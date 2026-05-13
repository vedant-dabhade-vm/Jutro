import { ThemeConfig } from '../types';
export declare const useThemeConfig: (baseConfig?: ThemeConfig) => {
    classNames?: Record<string, string>;
    styles?: Array<{
        selector: string;
        properties: Record<string, string>;
    }>;
    config: ThemeConfig | undefined;
};
