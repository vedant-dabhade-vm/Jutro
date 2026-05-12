import type { JSONSchemaGW } from '@digitalsdk/internal';
export declare const writeSchemaFiles: (destinationDirPath: string, definitions: {
    [key: string]: JSONSchemaGW;
}, rawSchemas?: JSONSchemaGW) => void;
