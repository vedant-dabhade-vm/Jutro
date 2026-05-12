import type { InputHTMLAttributes } from 'react';
import type { UseFieldCommonProps } from '../internal/FieldLayout/types';
import type { AttributesProps, FieldOnChangeProp, ValueProps } from '../internal/InputGeneric/types';
type TextInputOwnProps = {
    /**
     * onChange callback. Gets event as first argument and parsed input value as a second argument
     */
    onChange?: FieldOnChangeProp<React.ChangeEvent<HTMLInputElement>, string | null>;
};
type OverriddenProps = keyof UseFieldCommonProps<object> | keyof AttributesProps | keyof ValueProps;
type TextInputNativeProps = Omit<InputHTMLAttributes<HTMLInputElement>, OverriddenProps>;
export type TextInputProps = UseFieldCommonProps<TextInputNativeProps & Omit<ValueProps, 'onChange'> & AttributesProps & TextInputOwnProps>;
export {};
