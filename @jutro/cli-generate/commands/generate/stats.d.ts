import { BaseCommand } from '@jutro/cli-common';
import { StatsPromptReturnType } from '@jutro/types-cli';
export default class GenerateJutroStatsReport extends BaseCommand {
    static description: string;
    static examples: string[];
    static hidden: boolean;
    static flags: any;
    protected promptArguments(): Promise<StatsPromptReturnType>;
    run(): Promise<void>;
}
