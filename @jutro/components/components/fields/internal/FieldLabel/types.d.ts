import type { LabelHTMLAttributes } from 'react';
import type { FieldsTooltipShape, IntlMessageShape } from '@jutro/prop-types';
export type LabelProps = {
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
};
export type FieldLabelProps = Omit<LabelProps, 'secondaryLabel' | 'label' | 'tooltip'> & {
    label?: string;
    secondaryLabel?: string;
    tooltip?: {
        text: string;
        trigger?: string;
    };
    required?: boolean;
    disabled?: boolean;
    displayOnly?: boolean;
    isGroup?: boolean;
    groupLeftLabelAlign?: 'start' | 'center';
} & LabelHTMLAttributes<HTMLLabelElement | HTMLLegendElement>;
