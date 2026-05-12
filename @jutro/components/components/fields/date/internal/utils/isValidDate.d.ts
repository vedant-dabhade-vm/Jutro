import type { DateValue, JutroDate, JutroMonth, JutroYear, Variant } from '../../types';
/**
 * Validate date.
 * Eg: { day: 32, month: 1, year: 1970 } is false when variant is 'date'
 */
export declare function isValidDate(value?: DateValue, variant?: Variant): value is JutroDate | JutroMonth | JutroYear;
