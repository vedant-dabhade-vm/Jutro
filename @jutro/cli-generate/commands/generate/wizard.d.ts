import { GeneratorTypesEnum } from '@jutro/types-cli';
import GenerateComponentCommand from './component';
export default class GenerateWizardCommand extends GenerateComponentCommand {
    static description: string;
    static examples: string[];
    static flags: any;
    type: GeneratorTypesEnum;
    run(): Promise<void>;
}
