import { Config } from '@jutro/cli-common';
import type { CliConfigFile, CliConfiguration } from '../types/index';
declare class SdkConfig extends Config {
    protected resetUpdatedConfig: boolean;
    protected defaultConfig: {
        generators: {
            name: string;
            disableSchemaGeneration: boolean;
            target: string;
            targetUrl: string;
        }[];
    };
    init(configDir: string): void;
    get configuration(): CliConfigFile;
    set configuration(value: CliConfigFile);
    get configPath(): string;
    get sdksConfigurations(): Array<CliConfiguration>;
    set sdksConfigurations(configurations: Array<CliConfiguration>);
    protected isValidConfig(userConfig: CliConfigFile): boolean;
}
declare const _default: SdkConfig;
export default _default;
