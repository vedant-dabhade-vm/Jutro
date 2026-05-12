import type { Configuration } from 'webpack';
import type { ModuleFederationConfig } from '../types';
export declare const createModuleFederation: (moduleConfig?: ModuleFederationConfig) => (config: Configuration) => Configuration;
