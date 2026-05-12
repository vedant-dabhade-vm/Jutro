import type { TextareaHTMLAttributes } from 'react';
import type { UseFieldCommonProps } from '../internal/FieldLayout/types';
import type { AttributesProps, FieldOnChangeProp, ValueProps } from '../internal/InputGeneric/types';
type TextAreaOwnProps = {
    /**
     * Sets how many rows should be displayed initially in the textarea field
     * @default 3
     */
    rows?: number;
    /**
     * If true, character count will be displayed next to the label.
     * @default false
     */
    showCounter?: boolean;
    /**
     * onChange callback. Gets event as first argument and parsed input value as a second argument
     */
    onChange?: FieldOnChangeProp<React.ChangeEvent<HTMLTextAreaElement>, string>;
};
type OverriddenProps = keyof UseFieldCommonProps<object> | keyof AttributesProps | keyof ValueProps<HTMLTextAreaElement>;
type TextAreaNativeProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, OverriddenProps>;
export type TextAreaProps = UseFieldCommonProps<TextAreaOwnProps & TextAreaNativeProps & Omit<ValueProps<HTMLTextAreaElement>, 'onChange'> & AttributesProps>;
export type CharacterCounterProps = {
    id: string;
    className: string;
    currentCount: number;
    maxCount: number;
    disabled?: boolean;
    readOnly?: boolean;
};
export {};
