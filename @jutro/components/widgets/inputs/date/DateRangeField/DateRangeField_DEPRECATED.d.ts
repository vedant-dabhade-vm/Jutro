import React from 'react';
import { DateRangeValueShape, ValidationMessageShapeType } from '@jutro/prop-types';
import type { IntlMessageShape } from '@jutro/prop-types';
import { DateFieldProps } from '../types';
type UnusedDatePropTypes = Pick<DateFieldProps, 'value' | 'defaultValue' | 'errorMessage'>;
type DoublePathProps = {
    startPathValueProp?: string;
    endPathValueProp?: string;
    startPath?: string;
    endPath?: string;
    startDataPath?: string;
    endDataPath?: string;
};
type ErrorMessageType = {
    [key: string]: Record<string, ValidationMessageShapeType | IntlMessageShape | string>;
};
export type DateRangePropTypes = Omit<DateFieldProps, keyof UnusedDatePropTypes> & DoublePathProps & {
    value?: DateRangeValueShape;
    defaultValue?: DateRangeValueShape;
    endLabel?: IntlMessageShape;
    endSecondaryLabel?: IntlMessageShape;
    endTooltip?: string | Record<string, unknown>;
    endPlaceholder?: IntlMessageShape;
    endContentContainerClassName?: string;
    endControlClassName?: string;
    endLabelContainerClassName?: string;
    endLabelClassName?: string;
    highlightRange?: boolean;
    errorMessage?: ErrorMessageType;
};
export declare const DateRangeFieldInternal: React.FC<DateRangePropTypes>;
/**
 * @deprecated since v10.5.0
 */
export declare const DateRangeField: React.FC<DateRangePropTypes>;
export {};
