import { FC } from 'react';
/**
 * Handles loading available languages which are used by GlobalizationChooser.
 * It works only when both auth and TSM integrations are enabled AND no languages are passed manually to GlobalizationChooser
 */
export declare const LanguagesLoader: FC<{
    /** Callback fired when loading languages is finished */
    onLoad: () => void;
}>;
