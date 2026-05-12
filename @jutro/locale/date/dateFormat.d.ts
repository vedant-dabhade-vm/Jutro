import { IntlShape } from 'react-intl';
import { DataTypeShapeWithDateTime, dateFormatMap, DateFormats, DateObjectValueShape, DatePropValidationShape, DateValueShape } from '@jutro/prop-types';
type GetRecordValueType<T> = T extends Record<string, infer V> ? V : never;
type DateFormatShape = GetRecordValueType<typeof dateFormatMap>;
/**
 * @deprecated since v10.6.0
 */
export declare function formatDateToDataType(date: Date, dataType?: DataTypeShapeWithDateTime, includeTime?: boolean): DateValueShape;
/**
 * @deprecated since v10.6.0
 */
export declare function parseDateFromDataType(value: DatePropValidationShape, includeTime?: boolean): Date;
/**
 * @deprecated since v10.6.0
 */
export declare function formatDateToLocalePattern(date?: Date | null, formatDate?: IntlShape['formatDate'], displayFormat?: DateFormats, inputFormat?: string, timeZone?: string): string | undefined;
/**
 * Trim value based on input format.
 * Eg: '2022-01-12T00:00:00.000Z' to '2022-01' when input format
 * contain only month and year.
 *
 * @deprecated since v10.6.0
 */
export declare function trimToInputFormat(value: DateValueShape, inputFormat?: string): number | string | Date | Partial<DateObjectValueShape>;
/**
 * @deprecated since v10.6.0
 */
export declare function inputFormatToValueParts(inputFormat?: string): Array<keyof DateFormatShape>;
export {};
