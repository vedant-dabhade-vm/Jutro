import type { Config } from '@jest/types';
export declare const getConfigInitialOptions: (modules: {
    additionalModulePaths: string[] | null;
    webpackAliases: {
        src: string;
    } | null;
    jestAliases: Record<string, string> | null;
}) => Config.InitialOptions;
