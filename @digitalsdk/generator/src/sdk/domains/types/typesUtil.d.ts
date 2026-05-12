import { JSONSchemaGW } from '@digitalsdk/internal';
import { GenerationReport } from '../../../types';
type PropertySummary = {
    propType?: string;
    docType: string;
    objectKeys?: string[];
    importType?: {
        sanitizedName: string;
        originalName: string;
    };
    arrayItemType?: string;
    docDescription?: string;
};
export declare const generateTypescriptInterfaceFileForSchema: ({ destinationDirPath, schemaName, schema, otherSchemas, }: {
    destinationDirPath: string;
    schemaName: string;
    schema: JSONSchemaGW;
    otherSchemas: {
        [schemaName: string]: JSONSchemaGW;
    };
}) => void;
export declare const generateBatchSubRequestTypes: (tempWorkSpacePath: string, report: GenerationReport) => Promise<void>;
export declare const getSchemaPropertyType: ({ propertySchema, otherSchemas, schemaName, schema, propertyName, isParameterSchema, destinationDirPath, }: {
    propertySchema: JSONSchemaGW;
    otherSchemas: {
        [schemaName: string]: JSONSchemaGW;
    };
    schemaName: string;
    schema?: JSONSchemaGW | undefined;
    propertyName?: string | undefined;
    isParameterSchema?: boolean | undefined;
    termsSchemasKeys?: string[] | undefined;
    destinationDirPath?: string | undefined;
}) => PropertySummary;
export {};
