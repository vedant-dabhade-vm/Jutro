import type { InputHTMLAttributes } from 'react';
import type { UseFieldCommonProps } from '../internal/FieldLayout/types';
import type { AttributesProps, FieldOnChangeProp, ValueProps } from '../internal/InputGeneric/types';
export type Selection = {
    start: number;
    end: number;
};
export type FormatChars = {
    [key: string]: string;
};
export declare const inputTypes: {
    readonly INSERT: "INSERT";
    readonly DELETE_BACKWARD: "DELETE_BACKWARD";
    readonly DELETE_FORWARD: "DELETE_FORWARD";
    readonly UPDATE: "UPDATE";
};
export type InputType = keyof typeof inputTypes;
export type AllowedHTMLInputTypes = 'text' | 'password' | 'search' | 'tel' | 'url';
type MaskInputOwnProps = {
    /**
     * The value of the InputMask. Pass `null` to restore it to the default state.
     */
    value?: string | null;
    /**
     * Callback invoked when input value is changed. Gets event as first argument and parsed input value as a second argument
     */
    onChange?: FieldOnChangeProp<React.ChangeEvent<HTMLInputElement>, string | null, {
        unmasked: string | null;
    }>;
    /**
     * Mask that is used to format input value
     */
    mask: string;
    /**
     * Mask characters mapping that is used to replace mask character with value.
     * `Key` is the character in the mask that should be replaced. `Value` is a string containing a regular expression that is used to match characters.
     * Character classes can be useful when more specific characters are required https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions/Character_classes
     * @default {
     * 9: '[0-9]',
     * a: '[A-Za-z]',
     * A: '[A-Z]',
     * '*': '[A-Za-z0-9]',
     * '&': '[0-9A-Z]'
     * }
     */
    formatChars?: FormatChars;
    /**
     * Property that represents standard HTML types that you can pass to MaskInput
     * @default "text",
     */
    type?: AllowedHTMLInputTypes;
};
type OverriddenProps = keyof UseFieldCommonProps<object> | keyof AttributesProps | keyof ValueProps;
type MaskInputNativeProps = Omit<InputHTMLAttributes<HTMLInputElement>, OverriddenProps>;
export type MaskInputProps = UseFieldCommonProps<MaskInputNativeProps & Omit<ValueProps, 'onChange' | 'value'> & AttributesProps & MaskInputOwnProps>;
export {};
