declare const generateChangeLog: ({ workDir, forVersion, ignoredScopes, issuePrefixes, forAllTags, }: {
    workDir: string;
    forVersion: string;
    ignoredScopes: Array<string | undefined>;
    issuePrefixes: Array<string> | undefined;
    forAllTags?: boolean | undefined;
}) => Promise<void>;
export default generateChangeLog;
