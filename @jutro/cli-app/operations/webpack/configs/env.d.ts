export declare const environmentTypes: string[];
type ClientEnvironmentOptions = {
    publicUrl?: string;
    moduleFederationConfig?: {
        exposes: string;
        name: string;
    };
};
export declare const init: (mode?: string) => void;
type ValueDictionary = Record<string, string | boolean | number | undefined>;
type StringifiedEnv = {
    'process.env': Record<string, string | null>;
};
export declare const getClientEnvironment: ({ publicUrl, moduleFederationConfig, }?: ClientEnvironmentOptions) => {
    raw: ValueDictionary;
    stringified: StringifiedEnv;
};
export {};
