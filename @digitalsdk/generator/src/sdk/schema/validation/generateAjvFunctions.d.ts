import { JSONSchemaGW } from '@digitalsdk/internal';
export declare const generateAjvFunctions: (currentSchemas: {
    [key: string]: JSONSchemaGW;
}, allBaseSchemas: {
    [key: string]: JSONSchemaGW;
}, outputFolder: string, editionName?: string) => void;
