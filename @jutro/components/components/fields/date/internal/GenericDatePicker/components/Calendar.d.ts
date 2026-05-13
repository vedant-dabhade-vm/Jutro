import React from 'react';
import { DateCalendarProps } from '../../../calendars/DateCalendar/types';
import { MonthCalendarProps } from '../../../calendars/MonthCalendar/types';
import { YearCalendarProps } from '../../../calendars/YearCalendar/types';
import { DateValue } from '../../../types';
import type { GenericDatePickerOwnProps } from '../types';
type CalendarProps = Omit<DateCalendarProps | MonthCalendarProps | YearCalendarProps, 'value'> & {
    value?: DateValue;
};
type InputProps = Pick<GenericDatePickerOwnProps, 'variant' | 'minDate' | 'maxDate' | 'hideCurrentDateButton'>;
export declare const Calendar: React.FC<CalendarProps & InputProps & {
    contentRef?: React.RefObject<HTMLDivElement>;
}>;
export {};
