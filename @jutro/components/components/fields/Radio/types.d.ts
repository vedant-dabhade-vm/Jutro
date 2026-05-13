import type { InputHTMLAttributes } from 'react';
import type { FieldsTooltipShape, IntlMessageShape } from '@jutro/prop-types';
type RadioCustomProps = {
    /**
     * CSS class passed to root element of the component
     */
    className?: string;
    /**
     * Label associated with input field, also passed as a default value to 'aria-label'
     */
    label: IntlMessageShape;
    /**
     * Text to be displayed in the tooltip or tooltip object that includes: text - to show tooltip content, trigger - to set tooltip trigger
     */
    tooltip?: FieldsTooltipShape;
};
export type RadioProps = RadioCustomProps & Omit<InputHTMLAttributes<HTMLInputElement>, keyof RadioCustomProps | 'type' | 'readOnly' | 'aria-readonly'>;
export {};
