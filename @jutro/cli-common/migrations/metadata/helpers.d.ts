import { MetadataType } from '@jutro/types-cli';
export declare const getFilePathName: (file: string) => string;
export declare const getAllSchemaFiles: (schemaFileNamePattern: string) => string[];
export declare const getSchemaFile: (schemaFiles: string[], filePath: string) => string | null;
export declare const isFileAbleToBeMigrated: (fileMetadata: MetadataType | undefined, toVersion: string) => boolean;
export declare const parseMetadataFromFile: (filePath: string) => MetadataType | undefined;
