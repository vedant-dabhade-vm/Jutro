export type CheckIfFileExists = (path: string) => Promise<boolean>;
type Modification = {
    match?: string;
    replace: string;
};
export type EditUsingPaths = (source: Record<string, unknown>, depsPaths: string[][], pkgsPaths: string[][], modification: Modification) => Record<string, unknown>;
export type FindKeyPaths = (source: Record<string, unknown>, searchKey: string) => {
    depsPaths: string[][];
    pkgsPaths: string[][];
};
export {};
