import type { Config } from 'lighthouse';
export declare const lighthouseGenerator: (url: string, configFlag?: string, outputFlag?: Config.Settings['output'], outputDirFlag?: string, loginScriptPath?: string, username?: string, password?: string) => Promise<void>;
