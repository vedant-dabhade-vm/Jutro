import type { InputHTMLAttributes } from 'react';
import type { UseFieldCommonProps } from '../internal/FieldLayout/types';
import type { AttributesProps, FieldOnChangeProp } from '../internal/InputGeneric/types';
export type SliderValue = number | null;
export type RangeSliderValue = [number, number] | null;
export type SliderChangeEvent<T = SliderValue> = {
    target: {
        id?: string;
        value?: T;
    };
};
type SingleSliderVariant = {
    /**
     * If true, renders range slider. Otherwise single slider.
     * @deafult false
     */
    range?: false;
    /**
     * Initial value of input.
     * If value prop is specified along with this prop, this prop's value is
     * discarded.
     */
    initialValue?: SliderValue;
    /**
     * Value of input. Takes precedence over initialValue.
     * If this prop is passed, the component works in controlled mode and its value
     * will change only if this prop changes.
     */
    value?: SliderValue;
    /**
     * onChange callback.
     * Gets event as first argument and parsed input value as a second argument.
     */
    onChange?: FieldOnChangeProp<SliderChangeEvent, SliderValue>;
};
type RangeSliderVariant = {
    /**
     * If true, renders range slider. Otherwise single slider.
     */
    range: true;
    /**
     * Sets minimum range beetween start and end.
     * @default one step
     */
    minimumRange?: number;
    /**
     * Initial value of input.
     * If value prop is specified along with this prop, this prop's value is
     * discarded.
     */
    initialValue?: RangeSliderValue;
    /**
     * Value of input. Takes precedence over initialValue.
     * If this prop is passed, the component works in controlled mode and its value
     * will change only if this prop changes.
     */
    value?: RangeSliderValue;
    /**
     * onChange callback.
     * Gets event as first argument and parsed input value as a second argument.
     */
    onChange?: FieldOnChangeProp<SliderChangeEvent<RangeSliderValue>, RangeSliderValue>;
};
type SliderBaseProps = {
    /**
     * If this prop is passed as true, the component will display the min and max
     * values on either end of the Slider.
     * @default false
     */
    hideIndicators?: boolean;
    /**
     * Minimum value of the Slider.
     * If this prop is passed, the component does not allow decreasing value to be
     * lower than the specified one by using thumb/keyboard keys.
     * @default 0
     */
    min?: number;
    /**
     * Maximum value of the Slider.
     * If this prop is passed, the component does not allow increasing value to be
     * higher than the specified one by using thumb/keyboard keys.
     * @default 100
     */
    max?: number;
    /**
     * Step value for value change.
     * If this prop is passed, the component will increase/decrease its value on step
     * when the user moves thumb or press arrow keys.
     * @default 1
     */
    step?: number;
    /**
     * A callback called after the component is blurred
     */
    onBlur?: (event: React.FocusEvent) => void;
    /**
     * A callback called after the component is focused
     */
    onFocus?: (event: React.FocusEvent) => void;
};
type OverriddenProps = keyof SingleSliderVariant | keyof RangeSliderVariant | keyof SliderBaseProps | keyof AttributesProps;
type NativeProps = Omit<InputHTMLAttributes<HTMLInputElement>, OverriddenProps> & {
    'data-testid'?: string;
};
type NotSupportedProps = 'readOnly' | 'placeholder' | 'stateMessages';
type UseFieldProps<T> = Omit<UseFieldCommonProps<T & AttributesProps & NativeProps>, NotSupportedProps>;
export type SingleSliderProps = UseFieldProps<SliderBaseProps & Omit<SingleSliderVariant, 'range'>>;
export type RangeSliderProps = UseFieldProps<SliderBaseProps & Omit<RangeSliderVariant, 'range'>>;
export type SliderProps = UseFieldProps<SliderBaseProps> & (SingleSliderVariant | RangeSliderVariant);
export {};
