import { BaseCommand } from '@jutro/cli-common';
export default class AppTests extends BaseCommand {
    static description: string;
    static examples: string[];
    static jestConfigJs: string;
    static overridesConfigJs: string;
    /**
     * Allows user to pass any flags into jest via this command argv,
     * for instance: jutro app:tests --collectCoverage --passWithNoTests.
     * All argv are going to be passed into the jest flags
     */
    static strict: boolean;
    static flags: any;
    run(): Promise<void | number>;
}
