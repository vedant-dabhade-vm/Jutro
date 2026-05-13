import React from 'react';
import type { FieldsetHTMLAttributes } from 'react';
import { FieldsTooltipShape, IntlMessageShape } from '@jutro/prop-types';
import { StateMessages } from '../internal/FieldMessage/types';
import type { FieldOnChangeProp } from '../internal/InputGeneric/types';
type ToggleButtonGroupCustomProps = {
    /**
     * Initial value of input.
     * If value prop is specified along with this prop, this prop's value is discarded.
     */
    initialValue?: string;
    /**
     * Value of input. Takes precedence over initialValue.
     * If this prop is passed, component works in controlled mode and its value will change only if this prop changes.
     */
    value?: string | null;
    /**
     * onChange callback. Gets event as first argument and parsed input value as a second argument
     */
    onChange?: FieldOnChangeProp<React.ChangeEvent<HTMLInputElement>, string>;
    /**
     * CSS class passed to root element of the component
     */
    className?: string;
    /**
     * Label associated with input field, also passed as a default value to 'aria-label'
     */
    label: IntlMessageShape;
    /**
     * Option to change label position
     * @default 'top'
     */
    labelPosition?: 'top' | 'left';
    /**
     * Secondary label text to display
     */
    secondaryLabel?: IntlMessageShape;
    /**
     * Text to be displayed in the tooltip or tooltip object that includes: text - to show tooltip content, trigger - to set tooltip trigger
     */
    tooltip?: FieldsTooltipShape;
    /**
     * Error messages for the component
     */
    stateMessages?: StateMessages;
    /**
     * The `id` is routed to the root `<fieldset>` element. If no `id` is specified, it is generated.
     */
    id?: string;
    /**
     * If true, the label is not visible
     * @default false
     */
    hideLabel?: boolean;
    /**
     * If true, component is rendered as required and label has asterisk
     * @default false
     */
    required?: boolean;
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
};
export type ToggleButtonGroupProps = ToggleButtonGroupCustomProps & Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, keyof ToggleButtonGroupCustomProps | 'readOnly'>;
export type ToggleButtonGroupContextType = {
    isInvalid?: boolean;
    onChange?: FieldOnChangeProp<React.ChangeEvent<HTMLInputElement>, string>;
    name?: string;
    value?: string | null;
    disabled?: boolean;
    required?: boolean;
};
export {};
