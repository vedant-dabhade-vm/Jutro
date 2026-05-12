export declare const generateDigitalSdkUtils: ({ outputPath, digitalSdkPath, configForUtils, }: {
    outputPath: string;
    digitalSdkPath: string;
    configForUtils?: {
        dangerouslyForceEntityFieldGeneration: {
            [key: string]: string[];
        };
    } | undefined;
}) => Promise<void>;
