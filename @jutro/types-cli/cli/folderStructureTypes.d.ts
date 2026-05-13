import { XOR } from '.';
type PatternFolderStructureType = {
    strict?: boolean;
    pattern: string;
    children?: (PatternFolderStructureType | PathFolderStructureType)[];
};
type PathFolderStructureType = {
    path: string;
    children?: (PatternFolderStructureType | PathFolderStructureType)[];
};
export type FolderStructureType = XOR<PatternFolderStructureType, PathFolderStructureType> | XOR<PatternFolderStructureType, PathFolderStructureType>[];
export {};
