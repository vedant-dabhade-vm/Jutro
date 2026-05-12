import PropTypes from 'prop-types';
import type { MouseEvent } from 'react';
import { JutroDate } from '../../types';
import type { ButtonProps } from '../../../../Button/types';
export type DateCalendarProps = {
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
    initialValue?: JutroDate;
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
    onChange?: (event: MouseEvent<HTMLButtonElement>, value: JutroDate) => void;
    /**
     * Selected date. Takes precedence over initialValue.
     * If this prop is passed, component works in controlled mode and selected date will change only if this prop changes.
     */
    value?: JutroDate;
};
export type DayCellProps = Pick<DateCalendarProps, 'maxDate' | 'minDate' | 'onChange'> & {
    currentDay: JutroDate;
    date: JutroDate;
    focusedDate: JutroDate;
    selectedDay?: JutroDate;
    autofocusable?: boolean;
} & Pick<ButtonProps, 'onFocus'>;
export type CalendarView = 'DAY' | 'MONTH' | 'YEAR';
export type WeekStart = 1 | 2 | 3 | 4 | 5 | 6 | 7;
export declare const jutroDateShape: PropTypes.Requireable<PropTypes.InferProps<import("react").WeakValidationMap<JutroDate>>>;
