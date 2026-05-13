import { JSONSchemaGW } from '@digitalsdk/internal';
export declare const generateEntityInterfaceWithMapFile: ({ destinationDirPath, schemaName, schema, otherSchemas, }: {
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
    propertyDefinition: string;
};
