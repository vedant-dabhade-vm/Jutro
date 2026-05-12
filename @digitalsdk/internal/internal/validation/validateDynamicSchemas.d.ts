import { DynamicSchemaError } from '../types';
import type { JSONSchemaGW } from '..';
export declare const validateDynamicSchemas: (data: Record<string, unknown>, schema: JSONSchemaGW, referencedSchemasWithRules?: string[]) => {
    isValid: boolean;
    errors: DynamicSchemaError[];
};
