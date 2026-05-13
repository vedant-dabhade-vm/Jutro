type DevSocketType = {
    errors: (errors: string[]) => void;
    warnings: (warnings: string[]) => void;
};
export declare const isJsxRuntimeEnabled: () => boolean;
export declare const createEnvironmentHash: (env: Record<string, any>) => string;
export declare const getDevSocket: (warningLogger: (warnings: string) => void, errorLogger: (errors: string) => void) => DevSocketType;
export {};
