import { BaseCommand } from '@jutro/cli-common';
export default class ValidateTests extends BaseCommand {
    static description: string;
    static examples: string[];
    static flags: any;
    executeTests(flagsToInclude: string): void;
    run(): Promise<void>;
}
