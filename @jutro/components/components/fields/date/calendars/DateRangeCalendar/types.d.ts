import type { MouseEvent } from 'react';
import { JutroDate, JutroDateRange } from '../../types';
export type DateRangeCalendarProps = {
    /**
     * CSS class passed to root element of the component
     */
    className?: string;
    /**
     * If true, today button is hidden.
     * @default false
     */
    hideTodayButton?: boolean;
    /**
     * Initial selected date.
     * If value prop is specified along with this prop, this prop's value is discarded.
     */
    initialValue?: JutroDateRange;
    /**
     * Latest day that can be selected
     */
    maxDate?: JutroDate;
    /**
     * Earliest day that can be selected
     */
    minDate?: JutroDate;
    /**
     * Callback called when selected day is changed
     */
    onChange?: (event: MouseEvent<HTMLButtonElement>, value?: JutroDateRange) => void;
    /**
     * Selected date. Takes precedence over initialValue.
     * If this prop is passed, component works in controlled mode and selected date will change only if this prop changes.
     */
    value?: JutroDateRange;
    /**
     * Type of date input to select date
     */
    inputType?: 'start' | 'end';
};
export type DayRangeCellProps = Pick<DateRangeCalendarProps, 'maxDate' | 'minDate'> & {
    currentDay: JutroDate;
    date: JutroDate;
    hoverDate: JutroDate | null;
    focusedDate: JutroDate;
    autofocusable?: boolean;
    selectedRange?: JutroDateRange;
    onChange?: (event: MouseEvent<HTMLButtonElement>, value?: JutroDate) => void;
    onMouseEnter: (event: MouseEvent<HTMLButtonElement>) => void;
    onMouseLeave: (event: MouseEvent<HTMLButtonElement>) => void;
    onFocus: () => void;
    onBlur: () => void;
};
