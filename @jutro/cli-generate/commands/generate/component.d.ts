import { BaseCommand } from '@jutro/cli-common';
import { GeneratorTypesEnum } from '@jutro/types-cli';
export default class GenerateComponent extends BaseCommand {
    static description: string;
    static examples: string[];
    static flags: any;
    protected promptArguments(namePrompt: () => Promise<string>): Promise<{
        name: string;
        path: string;
    }>;
    type: GeneratorTypesEnum;
    run(): Promise<void>;
}
