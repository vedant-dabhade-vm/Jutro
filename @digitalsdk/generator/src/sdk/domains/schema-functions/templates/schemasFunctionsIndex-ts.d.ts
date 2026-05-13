import type { JSONSchemaGW } from '@digitalsdk/internal';
import { EditionsWithSchemas, SdkConfiguration } from '../../../../types';
export declare const generateSchemaFunctions: (destinationDirPath: string, supportedDomains: string[], config: SdkConfiguration, rawSchemas?: JSONSchemaGW, editionsGenerated?: EditionsWithSchemas[], jsonSchemaWithFieldsDynamicCalculation?: boolean) => {
    domainsWithSchemas: string[];
    hasMultilineProducts?: boolean | undefined;
};
type CustomSchemaTypes = 'JSONSchemaGW' | 'JSONSchemaWithFields' | 'JSONSchemaCoverage' | 'JSONSchemaScheduledItem';
type IndexConfig = {
    isAnyRules: boolean;
    isAnyProductSchemas: boolean;
    isMultiProductSchemas?: boolean;
    customSchemaTypes: CustomSchemaTypes[];
    typeNames: string[];
    definitions: DefinitionConfig[];
};
type DefinitionConfig = {
    schemaName: string;
    typeName: string;
    schemaTsType: CustomSchemaTypes;
    baseSchemaHasRules: boolean;
    referencesWithRules: string[];
    isAnyRules: boolean;
    isProductSchema: boolean;
    lineName?: string;
    editionsHaveRules: boolean;
    editions?: {
        editionName: string;
        hasRules: boolean;
        product: string;
    }[];
    baseEdition?: {
        editionName: string;
        hasRules: boolean;
    };
    coverages?: {
        coverageName: string;
        hasRules: boolean;
    }[];
    products?: string[];
};
export declare const generateSchemaIndexConfig: (allDefinitions: {
    [key: string]: JSONSchemaGW;
}, definitionsForDomain: {
    [key: string]: JSONSchemaGW;
}, jsonSchemaWithFieldsDynamicCalculation?: boolean, editionsWithSchemas?: EditionsWithSchemas[]) => IndexConfig;
export declare const getEditionsForSchema: (schemaName: string, editionsWithSchemas: EditionsWithSchemas[], products?: string[]) => {
    editionName: string;
    hasRules: boolean;
    product: string;
}[];
export declare const isJSONSchemaWithFields: (schema: JSONSchemaGW) => boolean;
export {};
