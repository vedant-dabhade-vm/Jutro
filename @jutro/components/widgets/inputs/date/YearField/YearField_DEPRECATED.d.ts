import React from 'react';
import type { FC } from 'react';
import type { DataTypeShapeWithNumber, PropValidationShape } from '@jutro/prop-types';
import type { DateFieldProps } from '../types';
import type { YearValueShape } from './types';
type DateFieldOverrideProps = 'value' | 'dataType' | 'inputFormat' | 'openToDate';
type DateFieldInheritedProps = Omit<DateFieldProps, DateFieldOverrideProps>;
export type YearFieldProps = DateFieldInheritedProps & {
    /**
     * Value to display in control
     */
    value?: YearValueShape;
    /**
     * Format of the value
     */
    dataType?: DataTypeShapeWithNumber;
    /**
     * Format of the year can be YYYY for four digits year or YY for two digits year
     */
    inputFormat?: PropValidationShape<'yyyy' | 'yy'>;
    /**
     * Used by @jutro/validation package: Sets minYear validation on YearField.
     * This prop can also be used to set the custom message overwrite.
     * This can be done by using a tuple with the first value as true and the second value as the custom message. For example: minYear: [SomeYear, "a custom message"].
     */
    minYear?: PropValidationShape<YearValueShape>;
    /**
     * Used by @jutro/validation package: Sets maxYear validation on YearField.
     * This prop can also be used to set the custom message overwrite.
     * This can be done by using a tuple with the first value as true and the second value as the custom message. For example: maxYear: [SomeYear, "a custom message"].
     */
    maxYear?: PropValidationShape<YearValueShape>;
    /**
     * If this prop is set and no year is selected, year picker will be opened with year range containing this year.
     * Year range has always length of 12 and is calculated exclusively based on this date using the following formula:
     * endYear = ceil(year / 12) * 12, startYear = endYear - 11, where "year" is taken from this prop.
     * For instance if this prop's value is 2000, year range will be 1993 - 2004.
     */
    openToDate?: YearValueShape;
};
export declare const YearFieldInternal: FC<YearFieldProps>;
/**
 * @deprecated since v10.5.0
 */
export declare const YearField: React.FC<YearFieldProps>;
export {};
