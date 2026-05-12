import { LabelRenderer } from '@jutro/prop-types';
export declare const getAvailableLanguages: <T>(availableLanguagesProp?: T[] | undefined, availableLanguagesContext?: T[] | undefined) => T[];
type Options<T> = {
    value: T;
    skipPropagation?: boolean;
    availableValues: Array<T>;
    renderValueLabel?: LabelRenderer;
    onValueChange: (value: T) => void;
    serviceCallback?: (value: T) => void;
};
type DropdownProps<T> = {
    availableValues: Array<{
        displayName: string;
        id: string;
    }>;
    onValueChange: (value: T) => void;
    value: T;
};
export declare const useI18nDropdown: <T extends string>({ value, availableValues, renderValueLabel, onValueChange, skipPropagation, serviceCallback, }: Options<T>) => DropdownProps<T>;
export {};
