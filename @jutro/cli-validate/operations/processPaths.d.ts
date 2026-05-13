import { ProcessedPatternPathsType, ProcessPatternItemType } from '@jutro/types-cli';
export declare const regexExtensionCheck: (path: string) => string;
declare const processPaths: (item: ProcessPatternItemType, parentPath?: string, applicationPath?: string) => ProcessedPatternPathsType;
export default processPaths;
