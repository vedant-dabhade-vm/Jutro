/**
 * Extracts messages from all files (js/jsx/ts/tsx) which match fileNamePattern and collects them
 * into a single file specified by outputFilePath
 *
 * @param params
 * @param params.basePath - the root path used for finding messages and outputting the combined messages
 * @param params.fileNamePattern - the pattern used to determine which files to extract messages from
 * @param params.globIgnorePatterns - the glob pattern used for ignoring files
 * @param params.outputFilePath - the path to where the combined messages should be output
 *
 */
export declare const extractMessagesJsx: ({ basePath, fileNamePattern, globIgnorePatterns, outputFilePath, }: {
    basePath?: string | undefined;
    fileNamePattern?: string | undefined;
    globIgnorePatterns?: string[] | undefined;
    outputFilePath?: string | undefined;
}) => Promise<void>;
