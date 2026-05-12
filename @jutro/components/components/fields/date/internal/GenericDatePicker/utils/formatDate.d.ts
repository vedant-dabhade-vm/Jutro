import type { DateFormats } from '@jutro/prop-types';
import type { DateValue, Variant } from '../../../types';
type Options = {
    locale: string;
    variant?: Variant;
    format?: DateFormats;
};
/**
 * Format date to locale string based on given type, locale and DateFormat.
 * Eg: { day: 1, month: 1, year: 1970 } with variant 'month', locale en-US and
 * format long returns January 1970
 */
export declare const formatDate: (value: DateValue | undefined | null, options: Options) => string | undefined;
export {};
