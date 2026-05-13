import { Requireable, WeakValidationMap } from 'react';
export type DateObjectValueShape = {
    year: number;
    month?: number;
    day?: number;
    hour?: number;
    minute?: number;
};
export type DateValueShape = number | string | Date | DateObjectValueShape;
export declare const dateObjectValueShape: WeakValidationMap<DateObjectValueShape>;
export declare const dateValueShape: Requireable<DateValueShape>;
export type DateRangeValueShape = {
    startDate?: DateValueShape;
    endDate?: DateValueShape;
};
export declare const dateRangeValueShape: Requireable<DateRangeValueShape>;
export type DateTimeZoneValueShape = {
    datetime?: DateValueShape;
    timezone?: string;
};
export declare const dateTimeZoneValueProps: WeakValidationMap<DateTimeZoneValueShape>;
export declare const dateTimeZoneValueShape: Requireable<DateTimeZoneValueShape>;
