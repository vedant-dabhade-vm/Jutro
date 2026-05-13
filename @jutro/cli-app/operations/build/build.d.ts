import type { WebpackEnv } from '@jutro/types-cli';
export declare const build: ({ mode, writeBuildStatsToFile, showProgress, }: {
    mode: WebpackEnv;
    writeBuildStatsToFile: boolean;
    showProgress: boolean;
}) => Promise<void>;
