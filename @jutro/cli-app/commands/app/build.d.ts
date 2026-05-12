import { BaseCommand } from '@jutro/cli-common';
export default class Build extends BaseCommand {
    static description: string;
    static examples: string[];
    static strict: boolean;
    static flags: any;
    run(): Promise<void>;
}
