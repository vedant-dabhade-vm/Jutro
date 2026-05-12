import type { FocusEventHandler } from 'react';
import { JutroMonth } from '../../../types';
export declare const useCalendarStatus: (focusedMonth: JutroMonth, selectedMonth?: JutroMonth) => {
    announceSelectedMonth: (month: JutroMonth) => void;
    handleOnMonthFocus: (month: JutroMonth) => FocusEventHandler<HTMLButtonElement>;
    status: string;
};
