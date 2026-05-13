import { LinterOptionType } from '@jutro/types-cli';
export declare const ALL_FILES_PATTERN = "**/*.{ts,tsx,js,jsx,json,json5,scss,css,html,mdx}";
export declare const runLinters: (linters: Array<LinterOptionType>) => 1 | null;
