import Command from '@oclif/command';
import { ConfigLogoOverride, ValidatorType } from '@jutro/types-cli';
export default abstract class BaseCommand extends Command {
    static flags: any;
    static strict: boolean;
    static validateFlag(flagValue: string | undefined, validator: ValidatorType, prompt: () => Promise<string>): Promise<string>;
    init(configDir?: string, cacheDir?: string, extendedConfig?: ConfigLogoOverride): Promise<void>;
}
