import React from 'react';
import { DateValueShape, IntlMessageShape } from '@jutro/prop-types';
import { TimeFieldPropTypes } from '../TimeField/TimeField';
import { DateFieldProps } from '../types';
export type DateTimeFieldPropTypes = Omit<TimeFieldPropTypes & DateFieldProps, 'value'> & {
    /**
     * Date and time to display
     */
    value?: DateValueShape;
    /**
     * Set the default field value on render if there is a default value; needs onValueChange to work
     */
    defaultValue?: DateValueShape;
    /**
     * Shows the time picker
     */
    showTime?: boolean;
    /**
     * Callback when blur event is invoked in time picker
     */
    onBlurTime?: (event: React.FocusEvent<HTMLInputElement>) => void;
    /**
     * Callback when focus event is invoked in time picker
     */
    onFocusTime?: (event: React.FocusEvent<HTMLInputElement>) => void;
    /**
     * If true, time picker is required
     */
    requiredTime?: boolean;
    /**
     * Shows errors for time picker
     */
    showErrorsTime?: boolean;
    /**
     * Shows required indicator for time picker
     */
    showRequiredTime?: boolean;
    /**
     * Shows optional indicator for time picker
     */
    showOptionalTime?: boolean;
    /**
     * Intl message for time picker label
     */
    labelTime?: IntlMessageShape;
    /**
     * Intl message for time picker label
     */
    secondaryLabelTime?: IntlMessageShape;
    /**
     * Hides the label on any layout for time picker
     */
    hideLabelTime?: boolean;
    /**
     * Tooltip for time picker
     */
    tooltipTime?: string | Record<string, unknown>;
    /**
     * Intl message for time picker placeholder
     */
    placeholderTime?: IntlMessageShape;
    /**
     * If true, the component will not convert the selected date to UTC
     */
    preserveTimeZone?: boolean;
};
export declare const DateTimeFieldInternal: React.FC<DateTimeFieldPropTypes>;
/**
 * @deprecated since v10.5.0
 */
export declare const DateTimeField: React.FC<DateTimeFieldPropTypes>;
