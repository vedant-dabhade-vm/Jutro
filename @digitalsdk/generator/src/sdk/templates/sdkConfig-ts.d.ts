import { EntitySchemaReports, SdkConfiguration } from '../../types';
export declare const generateSdkConfigFile: (destinationDirPath: string, config: SdkConfiguration, entitySchemaReports: EntitySchemaReports, languages?: {
    code: string;
    priority: number;
}[], hasMultilineProducts?: boolean) => void;
