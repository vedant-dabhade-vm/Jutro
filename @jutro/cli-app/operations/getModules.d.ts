type Paths = {
    appPath: string;
    appSrc: string;
    appNodeModules: string;
    appTsConfig: string;
    appJsConfig: string;
};
export declare const getModules: (paths: Paths) => Promise<{
    additionalModulePaths: string[] | null;
    webpackAliases: {
        src: string;
    } | null;
    jestAliases: Record<string, string> | null;
}>;
export {};
