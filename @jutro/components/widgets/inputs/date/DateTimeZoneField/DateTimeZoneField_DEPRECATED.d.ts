import React from 'react';
import { DateTimeZoneValueShape, IntlMessageShape } from '@jutro/prop-types';
import { DateTimeFieldPropTypes } from '../DateTimeField/DateTimeField_DEPRECATED';
import { TimezoneCode } from './timezones';
export type DateTimeZoneFieldPropTypes = Omit<DateTimeFieldPropTypes, 'value'> & {
    value?: DateTimeZoneValueShape;
    defaultValue?: DateTimeZoneValueShape;
    showTimeZone?: boolean;
    labelTimeZone?: IntlMessageShape;
    secondaryLabelTimeZone?: IntlMessageShape;
    tooltipTimeZone?: string | Record<string, unknown>;
    hideLabelTimeZone?: boolean;
    timeZones?: TimezoneCode[];
    defaultTimeZone?: TimezoneCode;
};
export declare const DateTimeZoneFieldInternal: React.FC<DateTimeZoneFieldPropTypes>;
/**
 * @deprecated since v10.5.0
 */
export declare const DateTimeZoneField: React.FC<DateTimeZoneFieldPropTypes>;
