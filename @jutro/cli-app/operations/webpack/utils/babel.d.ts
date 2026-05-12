import type { RuleSetRule } from 'webpack';
interface BabelLoaderFactoryOptions {
    hasJsxRuntime: boolean;
    isEnvDevelopment: boolean;
    isEnvProduction: boolean;
    isFastRefreshUsed: boolean;
    shouldUseSourceMap: boolean;
}
export declare const babelLoaderApp: ({ isEnvProduction, isEnvDevelopment, isFastRefreshUsed, }: BabelLoaderFactoryOptions) => RuleSetRule;
export declare const babelLoaderJutro: ({ isEnvProduction, }: BabelLoaderFactoryOptions) => RuleSetRule;
export declare const babelLoaderOther: ({ shouldUseSourceMap, }: BabelLoaderFactoryOptions) => RuleSetRule;
export {};
