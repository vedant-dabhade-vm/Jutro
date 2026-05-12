import { GeneratorTypes } from '@jutro/types-cli';
declare const generator: (type: GeneratorTypes, replacements: {
    name: string;
    outputdir: string;
}) => void;
export default generator;
