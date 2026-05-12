import { BaseCommand } from '@jutro/cli-common';
import { GeneratorTypes } from '@jutro/types-cli';
export default class GeneratePage extends BaseCommand {
    static description: string;
    static examples: string[];
    static flags: any;
    protected promptArguments(): Promise<{
        name: string;
        path: string;
        pathToComponentMap: string;
        pathToAppRoutes: string;
        pageType: GeneratorTypes;
    }>;
    run(): Promise<void>;
}
