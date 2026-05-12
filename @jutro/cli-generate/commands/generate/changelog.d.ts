import { BaseCommand } from '@jutro/cli-common';
export default class GenerateChangeLogCommand extends BaseCommand {
    static description: string;
    static examples: string[];
    static flags: any;
    private promptArguments;
    static splitByComma(value: string | undefined): string[];
    run(): Promise<void>;
}
