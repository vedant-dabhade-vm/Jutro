import { ThemeType } from '@jutro/types-cli';
export declare const configConfirmationPrompt: (fileName: string) => Promise<boolean>;
export declare const buildThemePrompt: () => Promise<{
    theme: ThemeType;
    addAnother: boolean;
}>;
