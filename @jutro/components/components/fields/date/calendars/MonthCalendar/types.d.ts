import React from 'react';
import PropTypes from 'prop-types';
import type { JutroMonth } from '../../types';
export type MonthCalendarProps = {
    /**
     * CSS class passed to root element of the component.
     */
    className?: string;
    /**
     * If true, current month button is hidden.
     * @default false
     */
    hideCurrentMonthButton?: boolean;
    /**
     * Selected month. Takes precedence over initialValue.
     * If this prop is passed, component works in controlled mode and selected month will change only if this prop changes.
     */
    value?: JutroMonth;
    /**
     * Initial selected month.
     * If value prop is specified along with this prop, this prop's value is discarded.
     */
    initialValue?: JutroMonth;
    /**
     * Callback called when selected month is changed.
     */
    onChange?: (event: React.MouseEvent<HTMLButtonElement>, value: JutroMonth) => void;
    /**
     * Earliest month that can be selected.
     */
    minMonth?: Required<JutroMonth>;
    /**
     * Latest month that can be selected.
     */
    maxMonth?: Required<JutroMonth>;
};
export type MonthCalendarInternalProps = {
    forcedYear?: JutroMonth;
    contentRef?: React.RefObject<HTMLDivElement>;
};
export declare const jutroMonthShape: PropTypes.Requireable<PropTypes.InferProps<{
    month: PropTypes.Validator<number>;
    year: PropTypes.Validator<number>;
}>>;
