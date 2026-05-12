import { AdditionalOperation, RulesLogic } from 'json-logic-js';
import { JSONSchema7 } from './jsonSchemaTypes';
export type XGwChoice = {
    code: string;
    description?: string;
    name?: string;
    sortOrder?: number;
    categories?: string[];
    currency?: string;
    values?: {
        value: string;
        valueType: string;
        name?: string;
        'x-gw-localizations'?: XGwLocalizations;
    }[];
    'x-gw-localizations'?: XGwLocalizations;
};
export type XGwAction = {
    actionTarget?: string;
    httpMethod?: string;
    description?: string;
    id?: string;
    urlSuffix?: string;
    'x-gw-localizations'?: XGwLocalizations;
};
export type XGwCanonicalParent = {
    id: string;
};
export type XGwOwningCoverable = {
    id: string;
};
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type XGwChild = {
    childType?: string;
    description?: string;
    graphProperty?: string;
    id?: string;
    title?: string;
    urlPart?: string;
    'x-gw-localizations'?: XGwLocalizations;
};
export type XGwOwningPolicyLine = {
    id: string;
    name?: string;
};
export type XGwOwningProduct = {
    id: string;
    name?: string;
};
export type XGwCoverageCategory = {
    code?: string;
    description?: string;
    name?: string;
    sortOrder?: number;
    'x-gw-localizations'?: XGwLocalizations;
};
export type XGwLocalizations = {
    title?: {
        [key: string]: string;
    };
    name?: {
        [key: string]: string;
    };
    description?: {
        [key: string]: string;
    };
};
export type xGwCoverages = {
    [coverageId: string]: {
        $ref?: string;
    };
} | {
    $ref?: string;
};
export type xGwRule = {
    jsonLogic: RulesLogic<AdditionalOperation>;
};
export type xGwCalculatedValues = {
    [keyword: string]: xGwRule;
};
type XGwValuePropertyTerm = 'bigDecimalValue' | 'booleanValue' | 'choiceValue' | 'dateValue' | 'dateTimeValue' | 'directValue' | 'stringValue' | 'typekeyValue';
type XGwValuePropertyScheduledItem = 'booleanValue' | 'choiceValue' | 'dateOnlyValue' | 'dateTimeValue' | 'decimalValue' | 'integerValue' | 'locationValue' | 'partyValue' | 'stringValue' | 'typekeyValue';
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type XGwValueProperty = XGwValuePropertyTerm | XGwValuePropertyScheduledItem;
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export interface JSONSchemaGW extends JSONSchema7 {
    'x-gw-rules'?: xGwRule[];
    'x-gw-calculatedValues'?: xGwCalculatedValues;
    'x-gw-reference-schema'?: string;
    'x-gw-referenceType'?: string;
    'x-gw-choices'?: XGwChoice[];
    'x-gw-typelist'?: string;
    'x-gw-segmentField'?: boolean;
    'x-gw-createOnly'?: boolean;
    'x-gw-coveredLocationField'?: boolean;
    'x-gw-sinceVersion'?: string;
    'x-gw-actions'?: XGwAction[];
    'x-gw-canonicalCollectionUri'?: string;
    'x-gw-canonicalElementUri'?: string;
    'x-gw-canonicalUri'?: string;
    'x-gw-entityId'?: string;
    'x-gw-requiredForBind'?: string[];
    'x-gw-requiredForCreate'?: string[];
    'x-gw-requiredForIssue'?: string[];
    'x-gw-requiredForQuote'?: string[];
    'x-gw-requiredForValidation'?: string[];
    'x-gw-filterable'?: string[];
    'x-gw-sortable'?: string[];
    'x-gw-defaultViews'?: string[];
    'x-gw-filterBy'?: string[];
    'x-gw-type'?: string;
    'x-gw-before'?: string;
    'x-gw-canonicalParent'?: XGwCanonicalParent;
    'x-gw-children'?: XGwChild[];
    'x-gw-owningPolicyLine'?: XGwOwningPolicyLine;
    'x-gw-owningProducts'?: XGwOwningProduct[];
    'x-gw-dynamicPropertiesMarker'?: boolean;
    'x-gw-forbidden'?: (string | XGwChoice)[];
    'x-gw-suggested'?: string[];
    'x-gw-precision'?: number;
    'x-gw-scale'?: number;
    'x-gw-resourceReference'?: boolean;
    'x-gw-maximum'?: string | number;
    'x-gw-minimum'?: string | number;
    'x-gw-coverages'?: xGwCoverages;
    'x-gw-scheduledItems'?: {
        $ref?: string;
    };
    'x-gw-coverageCategory'?: XGwCoverageCategory;
    'x-gw-choiceType'?: string;
    'x-gw-owningCoverable'?: XGwOwningCoverable;
    'x-gw-valueProperty'?: string;
    'x-gw-after'?: string;
    'x-gw-sortOrder'?: number;
    'x-gw-localizations'?: XGwLocalizations;
    'x-gw-tags'?: Record<string, unknown>;
    'x-gw-dynamicProperties'?: any;
    nullable?: boolean;
    properties?: {
        [key: string]: JSONSchemaGW;
    };
    items?: JSONSchemaGW | JSONSchemaGW[];
    additionalItems?: JSONSchemaGW;
    additionalProperties?: JSONSchemaGW;
    definitions?: {
        [key: string]: JSONSchemaGW;
    };
}
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type JSONSchemaField = Omit<JSONSchemaGW, 'properties' | 'title' | 'x-gw-forbidden'> & {
    title: string;
    'x-gw-forbidden'?: XGwChoice[];
};
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type JSONSchemaTerm = Omit<JSONSchemaGW, 'properties' | 'title' | 'x-gw-valueProperty'> & {
    title: string;
    properties: {
        [key: string]: JSONSchemaField;
    };
    'x-gw-valueProperty': XGwValueProperty;
};
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type JSONSchemaWithFields = Omit<JSONSchemaGW, 'properties'> & {
    properties: {
        [key: string]: JSONSchemaField;
    };
};
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type JSONSchemaWithTerms = Omit<JSONSchemaGW, 'properties'> & {
    properties: {
        [key: string]: JSONSchemaTerm;
    };
};
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type JSONSchemaCoverage = Omit<JSONSchemaGW, 'properties'> & {
    properties: {
        ccPolicySystemId?: JSONSchemaGW;
        clauseType?: JSONSchemaGW;
        id?: JSONSchemaGW;
        pattern?: JSONSchemaGW;
        selected?: JSONSchemaField;
        terms?: JSONSchemaWithTerms;
    };
};
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type JSONSchemaScheduledItem = Omit<JSONSchemaGW, 'properties'> & {
    properties: {
        id?: JSONSchemaGW;
        properties?: JSONSchemaWithTerms;
    };
};
export {};
