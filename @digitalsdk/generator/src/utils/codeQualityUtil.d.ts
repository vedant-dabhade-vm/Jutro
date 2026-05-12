import { EntitySchemaReports, SdkConfiguration } from '../types';
export declare const runPrettierAndRemoveUnusedImportsSdkApi: (outPutDirectory: string, supportedDomains: string[], entitySchemaReports: EntitySchemaReports, config: SdkConfiguration) => Promise<void>;
export declare const prettyContent: (contentToPrettier: string) => Promise<string>;
