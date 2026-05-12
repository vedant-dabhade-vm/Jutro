import { ProcessPatternItemType } from '@jutro/types-cli';
export declare const processStrictPaths: (item: ProcessPatternItemType, path: string) => string[];
declare const processStrict: (item: ProcessPatternItemType, applicationPath: string, parentPath: string) => string[];
export default processStrict;
