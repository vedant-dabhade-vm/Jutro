import type { Config } from 'lighthouse';
import { BaseCommand } from '@jutro/cli-common';
export default class GenerateLighthouseReport extends BaseCommand {
    static description: string;
    static examples: string[];
    static flags: any;
    protected promptArguments(): Promise<{
        url: string;
        config?: string;
        output?: Config.Settings['output'];
        outputDir?: string;
        loginScriptPath?: string;
        username?: string;
        password?: string;
    }>;
    run(): Promise<void>;
}
