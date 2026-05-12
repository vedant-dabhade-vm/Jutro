import type { ChangeEvent, InputHTMLAttributes } from 'react';
import type { IntlMessageShape } from '@jutro/prop-types';
export type TextInputProps = {
    inputState?: 'error';
    removeInputStyling?: boolean;
} & InputHTMLAttributes<HTMLInputElement>;
export type FieldOnChangeProp<TEvent, TParsedValue, TOptions extends {
    errorCode?: unknown;
    [key: string]: unknown;
} | undefined = undefined> = (event: TEvent, value: TParsedValue, options?: TOptions) => void;
export type AttributesProps = {
    /**
     * CSS class passed to root element of the component
     */
    className?: string;
    /**
     * Placeholder to display on an empty component
     */
    placeholder?: IntlMessageShape;
};
export type ValueProps<T = HTMLInputElement> = {
    /**
     * Initial value of input.
     * If value prop is specified along with this prop, this prop's value is discarded.
     */
    initialValue?: string | null;
    /**
     * Callback invoked when input value is changed
     */
    onChange?: (event: ChangeEvent<T>) => void;
    /**
     * Value of input. Takes precedence over initialValue.
     * If this prop is passed, component works in controlled mode and its value will change only if this prop changes.
     */
    value?: string | null;
};
