import type { DateValue, JutroMonth, JutroYear, Variant } from '../../types';
export declare const isDateBefore: (value: DateValue, valueToCompare?: DateValue, variant?: Variant) => boolean;
export declare const isMonthBefore: (value: JutroMonth, valueToCompare?: JutroMonth) => boolean;
export declare const isYearBefore: (value: JutroYear, valueToCompare?: JutroYear) => boolean;
