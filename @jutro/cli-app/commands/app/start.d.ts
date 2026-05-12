import { BaseCommand } from '@jutro/cli-common';
export default class AppStart extends BaseCommand {
    static description: string;
    static examples: string[];
    static strict: boolean;
    static flags: any;
    run(): Promise<void | number>;
}
