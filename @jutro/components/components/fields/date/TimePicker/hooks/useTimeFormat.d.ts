import type { JutroTime, TimeFormat } from '../types';
type UseTimeFormatReturn = {
    formatTime: (value: Nullable<JutroTime>) => string;
    parseTime: (value?: string) => Nullable<JutroTime>;
};
export declare const useTimeFormat: (timeFormat?: TimeFormat) => UseTimeFormatReturn;
export {};
