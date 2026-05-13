import type { RuleSetRule } from 'webpack';
interface StyleLoaderFactoryOptions {
    isEnvDevelopment: boolean;
    isEnvProduction: boolean;
    shouldUseSourceMap: boolean;
    appClassNamesPrefix?: string;
}
export declare const styleLoadersFactory: ({ isEnvProduction, shouldUseSourceMap, isEnvDevelopment, appClassNamesPrefix, }: StyleLoaderFactoryOptions) => RuleSetRule[];
export {};
