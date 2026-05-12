import { BaseCommand } from '@jutro/cli-common';
export default class ValidateMigrations extends BaseCommand {
    static description: string;
    static examples: string[];
    static flags: any;
    protected promptArguments(): Promise<{
        migrationsDir: string;
    }>;
    run(): Promise<void>;
}
