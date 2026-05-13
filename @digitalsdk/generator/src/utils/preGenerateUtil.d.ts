import { Target } from '@digitalsdk/internal';
import { EntitySchemaReports, ProductConfig, ProductTemplate } from '../types';
import type { SdkConfiguration } from '../types';
export type ProductConfigsForTarget = {
    [targetUrl: string]: ProductConfig[];
};
export declare const fetchAllOpenApiSchema: (configs: Array<SdkConfiguration>, outputPath: string) => Promise<void>;
export declare const filterDisabledProducts: (products: ProductConfig[], productTemplates: ProductTemplate[]) => ProductConfig[];
export declare const getProductConfigs: ({ configs, }: {
    configs: Array<SdkConfiguration>;
}) => Promise<ProductConfigsForTarget>;
type EntitySchemaApiCallConfig = {
    productId?: string | null;
    editionName?: string;
    outputPath: string;
    config: SdkConfiguration;
};
export declare const fetchAndWriteAllEntitySchemas: (configs: SdkConfiguration[], productConfigs: ProductConfigsForTarget, outputPath: string) => Promise<{
    entitySchemaReports: EntitySchemaReports;
    errors?: {
        entitySchemaApiCallConfig: EntitySchemaApiCallConfig;
        errorMessage?: string;
    }[];
}>;
export declare const getSuccessfulEntitySchemaRequest: (result: {
    entitySchemaApiCallConfig: EntitySchemaApiCallConfig;
    success: boolean;
}[]) => EntitySchemaApiCallConfig[];
export declare const getSupportedDomains: (target: Target) => string[];
export declare const getPreferredLanguages: (config: SdkConfiguration) => Promise<{
    code: string;
    priority: number;
}[]>;
export declare const getPreferredLanguagesPerConfig: (configs: SdkConfiguration[]) => Promise<{
    [key: string]: {
        code: string;
        priority: number;
    }[];
}>;
export declare const validateISVersionSchemaCompatibility: (config: SdkConfiguration) => Promise<void>;
export declare const isVersionSupported: (version: string | undefined) => boolean;
export declare const isProxySet: () => boolean;
export {};
