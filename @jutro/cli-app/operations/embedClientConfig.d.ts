import type { Config } from '@jest/types';
export declare const embedClientConfig: (clientConfig: Record<string, string> | ((config: Config.InitialOptions) => Record<string, string>) | null, initialConfig: Config.InitialOptions) => Config.InitialOptions | Record<string, string>;
