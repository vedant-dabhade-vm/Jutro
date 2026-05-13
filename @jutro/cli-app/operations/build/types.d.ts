import { Command } from 'commander';
import type { Configuration, RuleSetRule } from 'webpack';
export interface CliExecutionContext {
    optionalField?: unknown;
}
export interface Registration {
    (root: Command, context?: CliExecutionContext): void;
}
export interface OverridesConfig {
    webpack: WebpackOverrides;
    jest: JestOverrides;
    paths: PathsOverrides;
}
export type AliasType = {
    [index: string]: string | false | string[];
} | undefined;
export type WebpackPlugin = Configuration['plugins'] extends undefined | Array<infer X> ? X : never;
export type SharedModuleName = string;
export type ModuleFederationSharedPackage = {
    eager?: boolean;
    import?: false | string;
    packageName?: string;
    requiredVersion?: false | string;
    shareKey?: string;
    shareScope?: string;
    singleton?: boolean;
    strictVersion?: boolean;
    version?: false | string;
};
export type ModuleFederationSharedPackageConfig = Record<SharedModuleName, ModuleFederationSharedPackage>;
export type ModuleFederationSharedConfig = ModuleFederationSharedPackageConfig | Array<string | ModuleFederationSharedPackageConfig>;
export type ModuleFederationConfig = {
    name?: string;
    shared?: (defaults: Record<SharedModuleName, ModuleFederationSharedPackage>) => ModuleFederationSharedConfig;
    exposes?: 'jutro-app' | Record<string, string>;
    remotes?: Record<string, string>;
    filename?: string;
};
export interface WebpackOverrides {
    config?: Record<string, boolean | string | number> & {
        skipTsChecks?: boolean;
        alias?: Record<string, string>;
    };
    loaders?: Record<string, ((rule: RuleSetRule) => RuleSetRule) | undefined> & {
        custom?: RuleSetRule[];
    };
    plugins?: ((plugins: WebpackPlugin[]) => WebpackPlugin[]) | WebpackPlugin[];
    moduleFederation?: ModuleFederationConfig;
    final?: (config: Configuration) => Configuration;
}
export type JestOverrides = (config: Record<string, unknown>) => Record<string, unknown>;
export type PathsOverrides = (config: Record<string, unknown>) => Record<string, unknown>;
