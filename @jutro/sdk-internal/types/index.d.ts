export type { JSONSchemaGW, XGwAction, XGwCanonicalParent, XGwChild, XGwChoice, XGwCoverageCategory, XGwOwningCoverable, XGwOwningPolicyLine, XGwOwningProduct, xGwCoverages, xGwRule, XGwValueProperty, xGwCalculatedValues, JSONSchemaField, JSONSchemaTerm, JSONSchemaWithFields, JSONSchemaWithTerms, JSONSchemaCoverage, JSONSchemaScheduledItem, } from './customJsonSchemaTypes';
export type { JSONSchema7TypeName } from './jsonSchemaTypes';
export type { InitSdkParamObject, InitSdkParamObjectJutro, } from './initSdkTypes';
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export declare enum Target {
    PC = "PC",
    CC = "CC",
    BC = "BC",
    CM = "CM"
}
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type JobState = {
    data: {
        baseState?: {
            /**
             * The `code` of the `TypeKey`
             * @type {string}
             * @memberof TypeKeyReference
             */
            code: string;
            /**
             * The `name` of the `TypeKey`
             * @type {string}
             * @memberof TypeKeyReference
             */
            name?: string;
        };
    };
    lines?: {
        [lineName: string]: RiskState;
    };
};
export type RiskState = {
    data?: FieldsState;
    coverages?: CoveragesState;
    [riskName: string]: RiskState[] | CoveragesState | FieldsState | undefined;
};
export type FieldsState = Record<string, unknown>;
export type CoveragesState = {
    [coverageName: string]: CoverageState;
};
export type ScheduledItem = {
    properties?: {
        [key: string]: unknown;
    };
};
export type CoverageState = {
    selected?: boolean;
    terms?: {
        [termName: string]: Record<string, unknown>;
    };
    ['scheduled-items']?: ScheduledItem[];
};
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type DynamicSchemaError = {
    instancePath?: string;
    schemaPath?: string;
    keyword?: string;
    params?: {
        missingProperty?: string;
        comparison?: string;
        limit?: number | string;
        forbiddenProperty?: string;
    };
    message: string;
};
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type ValidationFunction = () => {
    isValid: boolean;
    errors: DynamicSchemaError[];
};
