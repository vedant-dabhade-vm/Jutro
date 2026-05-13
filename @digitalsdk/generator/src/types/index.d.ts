import { SafeString } from 'handlebars';
import { OpenAPIV3 } from 'openapi-types';
import { JSONSchemaGW, Target } from '@digitalsdk/internal';
export type GenerationReport = Array<SourceInfo>;
export type SourceInfo = {
    domainName: string;
    importedTypes: Array<ImportedType>;
    generateBatchSimplified: boolean;
};
export type ImportedType = {
    functionName: string;
    method: string;
    path?: string;
    optionType?: string;
    argumentType?: string;
    responseType?: string;
    resourceType?: string;
    includedType?: string;
    allowForCompositeApi?: boolean;
    'x-gw-resourceType'?: string;
    'x-gw-childResourceType'?: string;
};
export type Param = {
    name: string;
    description?: string;
    type: SafeString;
};
export type ParamsList = Array<Param>;
export type RequestInfo = {
    name: string;
    description: string | undefined;
    type: string;
    required: boolean | undefined;
} | undefined;
export type IncludedRequestInfo = {
    name: string;
    description: string | undefined;
    type: string;
} | undefined;
export type ApiFunctionGenerator = ({ domainName, methodName, methodPath, methodUrl, methodParams, description, responseInfo, requestInfo, includedRequestInfo, resourceType, optsParams, optsParamsRequired, docType, includeWrapper, isList, sinceVersion, }: {
    domainName: string;
    methodName: string;
    methodPath: string;
    methodUrl: string;
    methodParams: ParamsList;
    description?: string;
    responseInfo: {
        description: string;
        type: string;
        unwrap: boolean;
    };
    requestInfo: RequestInfo;
    includedRequestInfo: IncludedRequestInfo;
    resourceType?: string;
    optsParams?: string;
    optsParamsRequired: boolean;
    docType?: OpenAPIV3.MediaTypeObject;
    includeWrapper: boolean;
    isList: boolean;
    sinceVersion?: string;
}) => string;
export type GeneratorParams = {
    dryRun?: boolean;
    sdkConfigs: Array<SdkConfiguration>;
    outputPath?: string;
    jsonSchemaWithFieldsDynamicCalculation?: boolean;
};
export type SdkConfiguration = {
    name: string;
    disableSchemaGeneration?: boolean;
    target: Target;
    targetUrl: string;
    pcProducts?: string[];
    authCredentials: {
        username: string;
        password: string;
    };
};
export type EntitySchemaReports = {
    [sdkName: string]: EntitySchemaReport;
};
export type EntitySchemaReport = {
    path: string;
    products?: EntitySchemaReportProducts;
};
export type EntitySchemaReportProducts = {
    [key: string]: {
        path: string;
        editions?: {
            editionName: string;
            path: string;
        }[];
        error?: boolean;
    };
};
export type PreferredLanguages = {
    attributes: {
        typeKeys: {
            code: string;
            description: string;
            name: string;
            priority: number;
        }[];
    };
};
export type ProductConfig = {
    productId: string;
    editions: string[];
    visualized?: boolean;
};
export type ProductTemplate = {
    id: string;
    enabled: boolean;
};
export type AllSchemasAndEditions = {
    rawSchemas: JSONSchemaGW;
    editionsGenerated: EditionsWithSchemas[] | undefined;
} | undefined;
export type EditionsWithSchemas = {
    editionName: string;
    schemas: {
        [key: string]: JSONSchemaGW;
    };
    product: string;
};
export type DomainEntities = {
    domain: string;
    entities: {
        schemaName: string;
        availableFunctions: string[];
        hasType: boolean;
        schemaFunctionName: string;
    }[];
};
export type ScheduledItemsSummary = {
    schemaName: string;
};
export type CoverageSummary = {
    schemaName: string;
    ['scheduled-items']?: ScheduledItemsSummary;
};
export type RiskSummary = {
    schemaName: string;
    editions?: string[];
    coverages?: {
        [coverageName: string]: CoverageSummary;
    };
    risks?: {
        [riskName: string]: RiskSummary;
    };
};
export type JobLinesSummary = {
    lines: {
        [riskName: string]: RiskSummary;
    };
};
