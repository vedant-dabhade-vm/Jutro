import type { DateValue, JutroMonth, JutroYear, Variant } from '../../types';
export declare const isDateAfter: (value: DateValue, valueToCompare?: DateValue, variant?: Variant) => boolean;
export declare const isMonthAfter: (value: JutroMonth, valueToCompare?: JutroMonth) => boolean;
export declare const isYearAfter: (value: JutroYear, valueToCompare?: JutroYear) => boolean;
