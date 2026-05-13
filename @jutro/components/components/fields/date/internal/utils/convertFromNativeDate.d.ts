import type { JutroDate } from '../../types';
/**
 * Convert native JavaScript Date object to JutroDate.
 * Eg: new Date(1970, 0, 1) to { day: 1, month: 1, year: 1970 }
 */
export declare const convertFromNativeDate: (date: Date) => JutroDate;
