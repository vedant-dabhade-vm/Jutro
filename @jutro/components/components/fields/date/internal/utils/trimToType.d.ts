import type { DateValue, JutroMonth, JutroYear, Variant } from '../../types';
/**
 * Trim DateValue based on a picker type.
 * E.g.: { day: 1, month: 1, year: 1970 } to { month: 1, year: 1970 } when variant is 'month'
 */
export declare function trimToType(value?: DateValue, variant?: Variant): DateValue | undefined;
export declare function trimToMonth(value?: DateValue): JutroMonth | undefined;
export declare function trimToYear(value?: DateValue): JutroYear | undefined;
