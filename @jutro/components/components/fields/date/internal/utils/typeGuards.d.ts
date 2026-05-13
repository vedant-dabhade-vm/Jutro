import type { DateRangeValue, DateValue, JutroDate, JutroDateRange, JutroMonth, JutroYear } from '../../types';
export declare const isJutroDate: (value?: DateValue) => value is JutroDate;
export declare const isJutroMonth: (value?: DateValue) => value is JutroMonth;
export declare const isJutroYear: (value?: DateValue) => value is JutroYear;
export declare const isJutroRange: (value?: DateRangeValue) => value is JutroDateRange;
export declare const isEmptyJutroDate: (value?: DateValue | null) => value is DateValue;
