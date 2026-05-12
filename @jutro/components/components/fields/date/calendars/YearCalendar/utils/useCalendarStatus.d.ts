import type { FocusEventHandler } from 'react';
import { JutroYear } from '../../../types';
export declare const useCalendarStatus: (focusedYear: JutroYear, selectedYear?: JutroYear) => {
    announceSelectedYear: (year: JutroYear) => void;
    handleOnYearFocus: (year: JutroYear) => FocusEventHandler<HTMLButtonElement>;
    status: string;
};
