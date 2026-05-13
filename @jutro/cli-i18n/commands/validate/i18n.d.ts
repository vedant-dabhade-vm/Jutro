import { BaseCommand } from '@jutro/cli-common';
export default class ValidateI18nMessages extends BaseCommand {
    static description: string;
    static examples: string[];
    static flags: any;
    private createTempPaths;
    private extractMessagesAndCompare;
    run(): Promise<void>;
}
