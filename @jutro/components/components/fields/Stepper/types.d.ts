import type { InputHTMLAttributes } from 'react';
import type { UseFieldCommonProps } from '../internal/FieldLayout/types';
import type { AttributesProps, FieldOnChangeProp } from '../internal/InputGeneric/types';
type StepperOwnProps = {
    /**
     * Minimum value of Stepper.
     * If this prop is passed, component does not allow to decrease value to be lower than specified one by using arrow down key/button.
     */
    min?: number;
    /**
     * Maximum value of Stepper.
     * If this prop is passed, component does not allow to increase value to be higher than specified one by using arrow up key/button.
     */
    max?: number;
    /**
     * Step value for value change.
     * If this prop is passed, component will increase/decrease it's value on step when user press arrow key or button.
     * @default 1
     */
    step?: number;
    /**
     * onChange callback. Gets event as first argument and parsed input value as a second argument
     */
    onChange?: FieldOnChangeProp<React.ChangeEvent<HTMLInputElement>, number | undefined | null>;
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
type OverriddenProps = keyof StepperOwnProps | keyof AttributesProps;
type StepperNativeProps = Omit<InputHTMLAttributes<HTMLInputElement>, OverriddenProps>;
export type StepperProps = UseFieldCommonProps<StepperOwnProps & AttributesProps & StepperNativeProps>;
export {};
