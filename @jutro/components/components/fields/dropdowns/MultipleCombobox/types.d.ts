import React from 'react';
import type { InputHTMLAttributes } from 'react';
import { FieldsTooltipShape, IntlMessageShape } from '@jutro/prop-types';
import { StateMessagesProps } from '../../internal/FieldMessage/types';
import { FieldOnChangeProp } from '../../internal/InputGeneric/types';
import { InputRef } from '../../types';
import { DropdownOnChangeEvent, SelectValue } from '../types';
type MultipleComboboxOwnProps<TValue extends SelectValue = SelectValue> = {
    /**
     * Label associated with input field, also passed as a default value to 'aria-label'.
     */
    label: IntlMessageShape;
    /**
     * A list of options; only ComboboxOption's should be used.
     */
    children?: React.ReactNode;
    /**
     * Callback invoked when component value is changed
     */
    onChange?: FieldOnChangeProp<DropdownOnChangeEvent<Array<TValue> | null>, Array<TValue> | null, undefined>;
    /**
     * Callback invoked when component value is changed
     */
    onSearch?: (event: React.ChangeEvent<HTMLInputElement>) => void;
    /**
     * Callback invoked when key is pressed
     */
    onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
    /**
     * Callback invoked when new option is added
     */
    onAddNew?: (value: string) => void;
    /**
     * Takes precedence over initialValue. If passed, the component works in controlled mode.
     * The empty value is `[]` in multiple selection mode
     */
    value?: Array<TValue> | null;
    /**
     * Initial value of input.
     * If value prop is specified along with this prop, this prop's value is discarded.
     */
    initialValue?: Array<TValue>;
    /**
     * CSS class passed to root element of the component
     */
    className?: string;
    /**
     * If true, component is rendered in disabled state
     * @default false
     */
    disabled?: boolean;
    /**
     * If true, displays the component value as a plain text.
     * @default false
     */
    displayOnly?: boolean;
    /**
     * If true, component is rendered in read-only state
     * @default false
     */
    readOnly?: boolean;
    /**
     * If true, component is rendered as required and label has asterisk
     * @default false
     */
    required?: boolean;
    /**
     * Allows to select label position
     * @default 'top'
     */
    labelPosition?: 'top' | 'left';
    /**
     * Secondary label text to display
     */
    secondaryLabel?: IntlMessageShape;
    /**
     * Placeholder to display on an empty component
     */
    placeholder?: IntlMessageShape;
    /**
     * Text to be displayed in the tooltip or tooltip object that includes: text - to show tooltip content, trigger - to set tooltip trigger
     */
    tooltip?: FieldsTooltipShape;
    /**
     * A callback called after the component is blurred
     */
    onBlur?: (event: React.FocusEvent) => void;
    /**
     * A callback called after the component is focused
     */
    onFocus?: (event: React.FocusEvent) => void;
    /**
     * If true, the label is not visible.
     * @default false
     */
    hideLabel?: boolean;
    /**
     * A string specifying a name for the input
     */
    name?: string;
} & StateMessagesProps;
export type MultipleComboboxProps<TValue extends SelectValue = SelectValue> = Omit<InputHTMLAttributes<HTMLInputElement>, keyof MultipleComboboxOwnProps<TValue>> & MultipleComboboxOwnProps<TValue>;
export type MultipleComboboxComponent = {
    propTypes?: React.WeakValidationMap<MultipleComboboxProps>;
    defaultProps?: Partial<MultipleComboboxProps>;
    displayName?: string;
    <TValue extends SelectValue = SelectValue>(props: MultipleComboboxProps<TValue>, ref: React.ForwardedRef<InputRef>): React.ReactElement;
};
export {};
