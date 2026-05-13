import { RecursiveStringArrayType } from '.';
export type ProcessPatternItemType = {
    path: string;
    message?: string;
    children: ProcessPatternItemType[];
    pattern?: string;
    strict?: boolean;
    ignored?: string[];
    shouldMatchDirectories?: boolean;
};
export type ProcessedPatternPathsType = RecursiveStringArrayType | string[];
