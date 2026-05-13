import type { DateValue } from '../../types';
/**
 * Convert JutroDate to native JavaScript Date object.
 * Eg: { day: 1, month: 1, year: 1970 } to new Date(1970, 0, 1)
 */
export declare const convertToNativeDate: (value: NonNullable<DateValue>) => Date;
