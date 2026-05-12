import { JSONSchemaGW } from '@digitalsdk/internal';
type PropertyHandlebarsDefinition = {
    name: string;
    readOnly?: boolean | string;
    nullable?: boolean | string;
    isOptional: boolean;
    importedType?: {
        sanitizedName: string;
        originalName: string;
    };
    typeForDoc: string;
    docDescription?: string[];
    enumName?: string;
    enumDefinition?: string[];
};
export declare const generateEntityInterfaceFile: ({ destinationDirPath, schemaName, schema, otherSchemas, }: {
    destinationDirPath: string;
    schemaName: string;
    schema: JSONSchemaGW;
    otherSchemas: {
        [schemaName: string]: JSONSchemaGW;
    };
}) => {
    schemaName: string;
    schema: JSONSchemaGW;
    imports: string[];
    properties: PropertyHandlebarsDefinition[];
    enumDefinitions: {
        enumName?: string | undefined;
        enumDefinition?: string[] | undefined;
    }[];
};
export {};
