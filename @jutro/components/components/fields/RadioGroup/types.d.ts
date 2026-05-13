import React from 'react';
import type { FieldsetHTMLAttributes } from 'react';
import { FieldsTooltipShape, IntlMessageShape } from '@jutro/prop-types';
import type { StateMessages } from '../internal/FieldMessage/types';
import type { FieldOnChangeProp } from '../internal/InputGeneric/types';
type RadioGroupCustomProps = {
    /**
     * If true, radios inside group are rendered horizontally.
     * @default false
     */
    horizontal?: boolean;
    /**
     * The initial value of the RadioGroup. Use this prop to let the component work in an uncontrolled mode.
     */
    initialValue?: string;
    /**
     * The value of the RadioGroup. Takes precedence over the initialValue prop.
     */
    value?: string;
    /**
     * onChange callback. Gets event as first argument and parsed input value as a second argument
     */
    onChange?: FieldOnChangeProp<React.ChangeEvent<HTMLInputElement>, string>;
    /**
     * CSS class passed to root element of the component
     */
    className?: string;
    /**
     * The `id` is routed to the root `<fieldset>` element. If no `id` is specified, it is generated.
     */
    id?: string;
    /**
     * The placeholder for the component
     */
    placeholder?: IntlMessageShape;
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
};
export type RadioGroupProps = RadioGroupCustomProps & Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, keyof RadioGroupCustomProps | 'aria-readonly'>;
export type RadioGroupContextType = {
    isInvalid?: boolean;
    onChange?: FieldOnChangeProp<React.ChangeEvent<HTMLInputElement>, string>;
    value?: string;
    disabled?: boolean;
    name?: string;
};
export {};
