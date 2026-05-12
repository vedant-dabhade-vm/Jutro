import { GeneratorParams } from '@digitalsdk/generator';
export type JutroUtilsGeneratorParams = GeneratorParams & {
    jutroUtilsForDigitalSdkConfig?: {
        [key: string]: {
            dangerouslyForceEntityFieldGeneration: {
                [key: string]: string[];
            };
        };
    };
};
export declare const generateSdksForJutro: ({ dryRun, sdkConfigs, outputPath, jsonSchemaWithFieldsDynamicCalculation, jutroUtilsForDigitalSdkConfig, }: JutroUtilsGeneratorParams) => Promise<void>;
