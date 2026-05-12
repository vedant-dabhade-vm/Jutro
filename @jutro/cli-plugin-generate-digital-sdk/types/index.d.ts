import { Target } from '@digitalsdk/internal';
export type Credential = {
    username: string;
    password: string;
};
export type Credentials = {
    [key: string]: Credential;
};
export type CliConfigFile = {
    generators: Array<CliConfiguration>;
    optInFeatures?: {
        jsonSchemaWithFieldsDynamicCalculation?: boolean;
    };
    jutroUtilsForDigitalSdkConfig?: {
        [key: string]: {
            dangerouslyForceEntityFieldGeneration: {
                [key: string]: string[];
            };
        };
    };
};
export type CliConfiguration = {
    name: string;
    disableSchemaGeneration?: boolean;
    target: Target;
    targetUrl: string;
    pcProducts?: string[];
};
