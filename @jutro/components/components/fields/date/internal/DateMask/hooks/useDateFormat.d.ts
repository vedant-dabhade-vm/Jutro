import type { JutroDate, Variant } from '../../../types';
type UseDateFormatSignature = (variant: Variant) => {
    order: Array<keyof JutroDate>;
    separator?: string;
};
/**
 * Parse date to determine parts (day/month/year) order and separator.
 * E.g.: For 'en-US' locale and 'date' variant returns { order: ['month', 'day', 'year'], separator: '/' }
 */
export declare const useDateFormat: UseDateFormatSignature;
export {};
