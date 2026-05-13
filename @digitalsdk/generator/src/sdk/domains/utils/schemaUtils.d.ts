import type { JSONSchemaGW } from '@digitalsdk/internal';
export declare const getSchemaReferences: (currentSchema: JSONSchemaGW) => SchemaReference[];
type SchemaReference = {
    name: string;
    isEditionSchema: boolean;
};
export declare const getAllSchemaReferences: (schema: string, definitions: {
    [key: string]: JSONSchemaGW;
}, referenceMap?: {
    [key: string]: SchemaReference[];
}, schemaForEditionRefs?: {
    [key: string]: JSONSchemaGW;
} | undefined) => SchemaReference[];
export declare const getAllSchemaRefsForAjvGeneration: (currentSchema: JSONSchemaGW, otherSchemas: {
    [key: string]: JSONSchemaGW;
}, currentRefs?: {
    [key: string]: JSONSchemaGW;
}) => {
    [key: string]: JSONSchemaGW;
};
export declare const isCoverageRelatedSchema: (schemaName: string) => boolean;
export declare const sanitizeSchemaName: (schemaName: string) => string;
export declare const sanitizePropertyName: (propertyName: string) => string;
export {};
