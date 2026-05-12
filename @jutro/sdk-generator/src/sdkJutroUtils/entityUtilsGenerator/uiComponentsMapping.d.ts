import type { Symbol as TSMorphSymbol } from 'ts-morph';
import { JSONSchemaField } from '@digitalsdk/internal';
export declare const getUIdataForField: (fieldSymbol?: TSMorphSymbol, fieldSchema?: JSONSchemaField) => UIdataForField | null;
type RequiredField = {
    isRequiredField: boolean;
};
export type UIdataForField = (RequiredField & {
    isTextUI: true;
}) | (RequiredField & {
    isNumberUI: true;
    castToString?: boolean;
}) | (RequiredField & {
    isDateUI: true;
}) | (RequiredField & {
    isDateTimeUI: true;
}) | (RequiredField & {
    isBooleanUI: true;
}) | (RequiredField & {
    isSelectUI: true;
    castToTypeKey?: boolean;
}) | (RequiredField & {
    isMonetaryAmountUI: true;
});
export declare const getImportsForField: (fieldType: UIdataForField) => {
    root?: string[];
    internal?: string[];
    new?: string[];
};
export {};
