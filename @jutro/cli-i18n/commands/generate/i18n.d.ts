import { BaseCommand } from '@jutro/cli-common';
export default class TranslateI18nMessages extends BaseCommand {
    static description: string;
    static examples: string[];
    static flags: any;
    run(): Promise<void>;
}
