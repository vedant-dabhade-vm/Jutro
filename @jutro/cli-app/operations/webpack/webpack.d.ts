import type { Configuration } from 'webpack';
import type { WebpackOverrides } from './types';
export declare const overrideWebpack: (baseWebpackConfig: Configuration, clientOverrides: null | WebpackOverrides, envVars: {
    raw: Record<string, undefined | string | boolean | number>;
}, webpackEnv: string) => Configuration;
