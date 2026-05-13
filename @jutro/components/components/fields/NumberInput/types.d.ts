import type { InputHTMLAttributes } from 'react';
import type { UseFieldCommonProps } from '../internal/FieldLayout/types';
import type { AttributesProps, FieldOnChangeProp } from '../internal/InputGeneric/types';
type NumberInputOwnProps = {
    /**
     * Minimum value of input.
     * If this prop is passed, component does not allow to enter values, lower than specified one by using arrow down key/button.
     */
    min?: number;
    /**
     * Maximum value of input.
     * If this prop is passed, component does not allow to enter values, higher than specified one by using arrow up key/button.
     */
    max?: number;
    /**
     * Step value for value change.
     * If this prop is passed, component will increase/decrease it's value on step when user press arrow key or button.
     */
    step?: number;
    /**
     * The number of decimal places to display in the value
     */
    decimalPlaces?: number;
    /**
     * If set to `true`, hides the thousands separator
     * @default false
     */
    hideGrouping?: boolean;
    /**
     * onChange callback. Gets event as first argument and parsed input value as a second argument
     */
    onChange?: FieldOnChangeProp<React.ChangeEvent<HTMLInputElement> | React.KeyboardEvent<HTMLInputElement>, number | null>;
    /**
     * Value of input. Takes precedence over initialValue.
     * If this prop is passed, component works in controlled mode and its value will change only if this prop changes.
     */
    value?: number | null;
    /**
     * Initial value of input.
     * If value prop is specified along with this prop, this prop's value is discarded.
     */
    initialValue?: number | null;
};
type OverriddenProps = keyof NumberInputOwnProps | keyof AttributesProps;
type NumberInputNativeProps = Omit<InputHTMLAttributes<HTMLInputElement>, OverriddenProps>;
export type NumberInputProps = UseFieldCommonProps<NumberInputOwnProps & AttributesProps & NumberInputNativeProps>;
export {};
