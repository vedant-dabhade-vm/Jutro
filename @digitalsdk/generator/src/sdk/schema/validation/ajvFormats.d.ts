import type { Format } from 'ajv';
export type DefinedFormats = {
    [key: string]: Format;
};
declare const customFormats: DefinedFormats;
export default customFormats;
