import React from 'react';
import { IntlMessageShape } from '@jutro/prop-types';
export type SelectValue = {
    id: string;
    label: IntlMessageShape;
    [index: PropertyKey]: unknown;
};
export type SelectOptionProps<TValue extends SelectValue = SelectValue> = {
    /**
     * Marks the option as disabled
     * @default false
     */
    disabled?: boolean;
    /**
     * CSS class passed to root element of the component
     */
    className?: string;
    /**
     * The value of the option
     */
    value: TValue;
};
export type SelectOptionComponent = {
    propTypes?: React.WeakValidationMap<SelectOptionProps>;
    defaultProps?: Partial<SelectOptionProps>;
    displayName?: string;
    <TValue extends SelectValue = SelectValue>(props: SelectOptionProps<TValue>): React.ReactElement;
};
export type DropdownOnChangeEvent<TValue> = {
    target: {
        id: string;
        name?: string;
        value: TValue;
    };
};
export type ComboboxOptionProps<TValue extends SelectValue = SelectValue> = {
    /**
     * Marks the option as disabled
     * @default false
     */
    disabled?: boolean;
    /**
     * CSS class passed to root element of the component
     */
    className?: string;
    /**
     * The value of the option
     */
    value: TValue;
};
export type ComboboxOptionComponent = {
    propTypes?: React.WeakValidationMap<ComboboxOptionProps>;
    defaultProps?: Partial<ComboboxOptionProps>;
    displayName?: string;
    <TValue extends SelectValue = SelectValue>(props: ComboboxOptionProps<TValue>): React.ReactElement;
};
