/**
 * Generates localization strings for a Plasmic project and saves them in a JSON file.
 * @param projectId - The ID of the Plasmic project.
 */
export declare const generateEditorTranslations: (editorProjectId: string, outputPath: string) => Promise<void>;
/**
 * Merges the content of two JSON files (jsxMessageOutputPath and editorTranslations) into a single JSON file.
 * @param jsxMessageOutputPath - The path to the i18n jsx message output file.
 */
export declare const mergeEditorTranslations: (jsxMessageOutputPath: string, editorTranslationsFilePath: string) => Promise<void>;
