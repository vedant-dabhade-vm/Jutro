import type { JSONSchemaGW } from '@digitalsdk/internal';
import type { EditionsWithSchemas, GenerationReport, SdkConfiguration } from '../../types';
export declare const generateDomains: (outputModuleDir: string, tempSdkOutputPath: string, config: SdkConfiguration, supportedDomains: string[], rawSchemas?: JSONSchemaGW, editionsGenerated?: EditionsWithSchemas[] | undefined, jsonSchemaWithFieldsDynamicCalculation?: boolean) => Promise<{
    report: GenerationReport;
    hasMultilineProducts: boolean | undefined;
}>;
