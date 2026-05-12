import type { Project } from 'ts-morph';
export declare const generateUtilsForEntity: ({ digitalSdkPath, entityName, entityOutputPath, domainName, sdkTsMorphProject, entityUsesJobLinesState, dangerouslyForceEntityFieldGeneration, }: {
    domainName: string;
    entityName: string;
    entityOutputPath: string;
    digitalSdkPath: string;
    sdkTsMorphProject: Project;
    entityUsesJobLinesState: boolean;
    dangerouslyForceEntityFieldGeneration: boolean;
}) => Promise<void>;
