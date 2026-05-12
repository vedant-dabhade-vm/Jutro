import type { JSONSchemaGW } from '@digitalsdk/internal';
import type { EditionsWithSchemas, JobLinesSummary } from '../../types';
export declare const generateJobLinesSummary: (definitions: {
    [key: string]: JSONSchemaGW;
}, editions?: EditionsWithSchemas[]) => JobLinesSummary;
