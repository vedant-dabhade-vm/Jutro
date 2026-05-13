import { DynamicSchemaError } from '../types';
export declare const dynamicKeywords: {
    [keywordName: string]: (keywordValue: any, DataValue: any, instancePath: string, format?: string) => DynamicSchemaError[];
};
