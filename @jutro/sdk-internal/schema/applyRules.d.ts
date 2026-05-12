import { JobState, JSONSchemaGW } from '../types';
/**
 * Traverses JSON Schema for x-gw-rules and applies them using json-logic-js
 * @deprecated Should now be imported from `@digitalsdk/internal`
 * @param properties
 * @param {JSONSchemaGW} props.schema Required JSON Schema which will have rules applied to it
 * @param {Record<string, unknown>} props.data Optional data that will be used to evaluate json-logic var rules. If not provided then pathToData will be used with jobState to retrieve the data for var rules
 * @param {JobState} props.jobState Optional object containing the entire job graph. If not provided then json-logic uri rules will not be processed
 * @param {String} props.pathToData Optional string which provides a path from the root of the jobState to the data which matches the schema. Used to find values that match json-logic uris
 * @return {schema: JSONSchemaGW} a new schema with rules applied
 */
export declare const applyRules: ({ schema, data, jobState, pathToData, referencedSchemasWithRules, }: {
    schema: JSONSchemaGW;
    data?: object | undefined;
    jobState?: JobState | undefined;
    pathToData?: string | undefined;
    referencedSchemasWithRules?: string[] | undefined;
}) => JSONSchemaGW;
