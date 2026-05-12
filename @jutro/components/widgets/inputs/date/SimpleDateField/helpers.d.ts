/// <reference types="react" />
import type { DateObjectValueShape, DatePropValidationShape, StringPropValidationShape } from '@jutro/prop-types';
export type FieldType = 'day' | 'month' | 'year';
type FormatterValue = string | number;
type FormatterOptions = {
    localeFormat?: string;
    yearFormat?: string;
    minDate?: DatePropValidationShape;
    maxDate?: DatePropValidationShape;
};
type Formatter = (value: FormatterValue, options?: FormatterOptions) => FormatterValue;
export declare const DEFAULT_INPUT_FORMAT = "MM/dd/yyyy";
export declare function preventDefaultIfNotNumberKey(evt: React.KeyboardEvent<HTMLInputElement>): void;
export declare function toInt(value: FormatterValue): FormatterValue;
export declare function toZeroIndexedMonth(value: FormatterValue): FormatterValue;
export declare function toOneIndexedMonth(value: FormatterValue): FormatterValue;
export declare function toLocaleFormat(value: FormatterValue, options?: FormatterOptions): FormatterValue;
export declare function toTwoDigitYear(value: FormatterValue, options?: FormatterOptions): FormatterValue;
export declare function toFourDigitYear(value: FormatterValue, options?: FormatterOptions): FormatterValue;
/**
 * Extract part of the date format.
 * Eg: For fieldType 'day' and input format 'd/MM/yyyy' will
 * return 'd'
 */
export declare function extractFieldFormat(fieldType: FieldType, inputFormat: string, yearFormat?: string): string;
/**
 * Call all function in 'formatters' array and return result
 */
export declare function applyFormatters(formatters: Array<Formatter>, fieldValue?: string | number, options?: FormatterOptions): FormatterValue | undefined;
/**
 * Check if value is valid date object
 * Eg. for value { month: 0, year: 2022 } and inputFormat 'MM/yyyy' will
 * check if value have non null/undefined properties for month and year
 */
export declare function isValidDateObject(value: Partial<DateObjectValueShape>, inputFormat: string): boolean;
/**
 * Return date object extended with default values
 * Eg { day: undefined, month: 0, year: 2022 } will return
 * { day: 1, month: 0, year: 2022 }
 */
export declare function extendDateWithDefaults(value: Partial<DateObjectValueShape>): Required<Pick<DateObjectValueShape, 'year' | 'month' | 'day'>>;
/**
 * Trim inputFormat and leave only parts that is specified in fieldParts
 * Eg for inputFormat 'MM/dd/yyyy' and field parts ['month', 'year]
 * will return 'MM/yyyy'
 */
export declare function trimInputFormat(inputFormat: string, fieldParts: Array<FieldType>): string;
/**
 * Calculate correct input format. By defualt inputFormat is
 * gathered from locale unless user wants to override it.
 */
export declare function getInputFormat(availableFields: Array<FieldType>, dateLocale: Locale, userInputFormat?: StringPropValidationShape): StringPropValidationShape;
export {};
