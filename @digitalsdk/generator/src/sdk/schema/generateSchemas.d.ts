import type { JSONSchemaGW } from '@digitalsdk/internal';
import { AllSchemasAndEditions, EditionsWithSchemas, EntitySchemaReportProducts, EntitySchemaReports } from '../../types';
import type { SdkConfiguration } from '../../types';
export declare const generateSchemas: (entitySchemaReports: EntitySchemaReports, config: SdkConfiguration, workspaceOutputDirectory: string) => AllSchemasAndEditions;
export declare const generateEditions: (entitySchemaReportProducts: EntitySchemaReportProducts, workspaceOutputDirectory: string, rawSchemas: JSONSchemaGW) => EditionsWithSchemas[];
export declare const generateLineSummaryFiles: (schemaData: JSONSchemaGW, outputDirectory: string, editions?: EditionsWithSchemas[]) => void;
export declare const generate: (schemaData: JSONSchemaGW, outputDirectory: string, rawSchemas?: JSONSchemaGW, editionName?: string) => void;
export declare const addProductAndLinePropertiesToSchemas: (productSchemas: JSONSchemaGW) => JSONSchemaGW;
