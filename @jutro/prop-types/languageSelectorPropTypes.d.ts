import { Requireable, WeakValidationMap } from 'react';
export type LabelRenderer = <T>(value: T) => string | undefined;
export type LanguageSelectorProps = {
    /**
     * Id of component
     */
    id: string;
    /**
     * Css class passed to container
     */
    className?: string;
    /**
     * Css class passed to control element
     */
    controlClassName?: string;
    /**
     * Css class passed to toggle button
     */
    toggleClassName?: string;
    /**
     * Default language value (uses language from LanguageContext if this value is not provided)
     */
    languageValue?: string;
    /**
     * If true - prevents updating LocalizationService - just triggers onValueChange
     */
    skipPropagation?: boolean;
    /**
     * Hides dropdown indicator
     */
    hideDropdownIndicator?: boolean;
    /**
     * Hides selected language label
     */
    hideLabel?: boolean;
    /**
     * List of available languages to select (uses languages from LanguageContext if this list is not provided)
     */
    availableLanguageValues?: Array<string>;
    /**
     * Method for rendering language label based on language code
     */
    renderLanguageLabel?: LabelRenderer;
    /**
     * Callback triggered on language value change
     */
    onLanguageValueChange?: ({ language, defaultLocale, }: {
        language?: string;
        defaultLocale?: string;
    }) => void;
};
export declare const languageSelectorPropTypes: WeakValidationMap<LanguageSelectorProps>;
export declare const languageSelectorShape: Requireable<LanguageSelectorProps>;
