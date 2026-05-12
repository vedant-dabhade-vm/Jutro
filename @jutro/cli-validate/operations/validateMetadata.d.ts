declare const validateMetadata: (metadataFiles: string[], schemaPath: string) => ({
    file: string;
    errorMessages: unknown[];
} | undefined)[];
export { validateMetadata };
