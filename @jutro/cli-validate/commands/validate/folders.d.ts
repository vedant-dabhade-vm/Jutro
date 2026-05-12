import { BaseCommand } from '@jutro/cli-common';
import { ProcessedPatternPathsType, ProcessPatternItemType } from '@jutro/types-cli';
export default class ValidateFolders extends BaseCommand {
    static description: string;
    static examples: string[];
    static flags: any;
    static beginningMessage: string;
    static successMessage: string;
    static errorMessage: string;
    static processFunction: (item: ProcessPatternItemType) => ProcessedPatternPathsType;
    static logAllErrors: (errors: string[]) => void;
    run(): Promise<void>;
}
