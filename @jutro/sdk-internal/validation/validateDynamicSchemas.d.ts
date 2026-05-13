import type { JSONSchemaGW } from '@digitalsdk/internal';
import { DynamicSchemaError } from '../types';
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export declare const validateDynamicSchemas: (data: Record<string, unknown>, schema: JSONSchemaGW, referencedSchemasWithRules?: string[]) => {
    isValid: boolean;
    errors: DynamicSchemaError[];
};
