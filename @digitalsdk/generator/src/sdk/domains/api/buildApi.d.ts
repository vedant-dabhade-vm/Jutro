import { OpenAPIV3 } from 'openapi-types';
import type { GenerationReport, ImportedType } from '../../../types';
export type PathItemObjectWithLookup = OpenAPIV3.PathItemObject & {
    [key: string]: unknown;
};
declare const buildAPIsAndAssociatedTypes: (schemasDirPath: string, outputDirPath: string, supportedDomains: string[], target: string) => GenerationReport;
declare const generateAPIs: (domainName: string, schema: OpenAPIV3.Document, outputDirPath: string, target: string, typesDirectory: string) => GenerationReport;
declare const buildClientAPIs: (domainName: string, schemaFile: OpenAPIV3.Document, target: string, typesDirectory: string) => [string, string[], ImportedType[]];
declare const buildActionMap: (totalTypesToImport: ImportedType[]) => {
    [key: string]: {
        [key: string]: string;
    };
};
export { buildAPIsAndAssociatedTypes, generateAPIs, buildClientAPIs, buildActionMap, };
