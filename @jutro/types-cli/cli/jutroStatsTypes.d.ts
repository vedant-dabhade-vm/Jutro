import * as tr from '@babel/traverse';
import * as parser from '@babel/types';
export type CommonStatsArgumentsType = {
    featureStatsFileNamePattern: string;
    projectStatsFileNamePattern: string;
    metadataStatsFileNamePattern: string;
    jsStatsFileNamePattern: string;
    ignorePatterns: string;
    fileNamePattern?: string;
    reportPath: string;
};
export type SingleStatsCollectionType = {
    projectPath: string;
} & CommonStatsArgumentsType;
export type StatsArgumentsType = {
    modulesPath: string;
} & CommonStatsArgumentsType;
export type StatsPromptReturnType = {
    modulesPath: Array<string>;
} & CommonStatsArgumentsType;
export type GeneralStatsConfig = {
    fileNamePattern?: string;
    ignorePatterns?: Array<string>;
    reportFolderName: string;
    projectPath: string;
};
export type JutroVersionDataType = {
    '@jutro/app'?: string;
    '@jutro-platform'?: string;
    appName: string;
    appVersion: string;
    commitHash: string;
};
export type IdentifierType = parser.JSXIdentifier | parser.JSXMemberExpression | parser.JSXNamespacedName;
export type ASTType = tr.Node;
export type ComponentPayloadType = {
    component: string;
    props?: Array<Record<string, unknown>>;
    componentProps?: Record<string, unknown>;
    children?: Record<string, unknown>;
} | string | Record<string, unknown> | undefined;
export type MetadataReportShape = Record<string, string | {
    props: string[];
} | number>;
export type ActionReturnType = {
    type?: string;
    payload?: string | ComponentPayloadType | Record<string, unknown>;
};
export type ActionFunctionType = (value?: Record<string, unknown> | string | ComponentPayloadType) => ActionReturnType;
export type FilterFunctionType = (path: tr.NodePath) => string | undefined | {
    component: string;
    props: string | Record<string, unknown>;
};
export type ExternalLibFilterFunctionType = (path: tr.NodePath) => Record<string, string> | undefined;
export type StatsType = {
    section: string;
    filterValue: FilterFunctionType | ExternalLibFilterFunctionType;
    actions: Array<ActionFunctionType>;
};
export type ObjectType = Record<string, string>;
export type FeatureStatsType = {
    hasAuth: boolean;
    hasDataDog: boolean;
    hasGA: boolean;
    hasTSM: boolean;
    hasZipkin: boolean;
    hasMicroApp: boolean;
    hasTypeScript: boolean;
    hasMetadata: boolean;
    usingLegacyWebpack: boolean;
    hasLogLevelSetting: boolean;
};
