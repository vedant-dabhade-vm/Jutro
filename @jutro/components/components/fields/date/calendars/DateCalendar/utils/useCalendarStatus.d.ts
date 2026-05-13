import type { FocusEventHandler } from 'react';
import { JutroDate } from '../../../types';
import type { CalendarView } from '../types';
export declare const useCalendarStatus: ({ calendarView, focusedDate, selectedDate, }: {
    calendarView: CalendarView;
    focusedDate: JutroDate;
    selectedDate?: JutroDate | undefined;
}) => {
    announceSelectedDay: (date: JutroDate) => void;
    handleOnDayFocus: (date: JutroDate) => FocusEventHandler<HTMLButtonElement>;
    status: string;
};
