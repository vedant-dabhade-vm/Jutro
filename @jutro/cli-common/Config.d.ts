import { ConfigLogoOverride } from '@jutro/types-cli';
declare abstract class Config {
    private _configPath;
    private _cachePath;
    private _cache;
    private _configuration;
    protected defaultConfig: {};
    protected cliLogoConfig: ConfigLogoOverride | undefined;
    get configuration(): Record<string, unknown>;
    protected set configuration(value: Record<string, unknown>);
    init(configDir: string, cacheDir?: string, logoOverride?: ConfigLogoOverride): void;
    get configPath(): string;
    getCacheValue(key: string): string;
    setCacheValue(key: string, value: string): void;
    clearCache(): void;
    clearConfig(): void;
    cliInfo(): void;
    createDefaultConfigFile(): void;
    private resetFile;
    protected isValidConfig(_config: Record<string, unknown>): boolean;
    private setupConfiguration;
    private updateConfig;
    private setupCache;
}
export { Config };
