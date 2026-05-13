import { OutputFlags } from '@oclif/parser';
import { BaseCommand } from '@jutro/cli-common';
import { ConfigThemeType } from '@jutro/types-cli';
export declare const CLI_THEME_CONFIG_NAME = ".themesConfig.json";
export default abstract class GenerateThemes extends BaseCommand {
    static description: string;
    static examples: string[];
    static flags: any;
    protected parsedFlags?: OutputFlags<typeof GenerateThemes.flags>;
    private buildConfig;
    protected getThemesBundle(): Promise<ConfigThemeType>;
    protected getConfigPath: () => string;
    private readConfig;
    private writeConfig;
    private addThemeToConfig;
    run(): Promise<void>;
    protected loadEnvFiles(): void;
    protected getAppId(): string | undefined;
}
