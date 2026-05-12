import { MouseEvent } from 'react';
import PropTypes from 'prop-types';
import { JutroYear } from '../../types';
export type YearCalendarProps = {
    /**
     * CSS class passed to root element of the component.
     */
    className?: string;
    /**
     * If true, current year button is hidden.
     * @default false
     */
    hideCurrentYearButton?: boolean;
    /**
     * Initial selected year.
     * If value prop is specified along with this prop, this prop's value is discarded.
     */
    initialValue?: JutroYear;
    /**
     * Selected year. Takes precedence over initialValue.
     * If this prop is passed, component works in controlled mode and selected year will change only if this prop changes.
     */
    value?: JutroYear;
    /**
     * Latest year that can be selected.
     */
    maxYear?: JutroYear;
    /**
     * Earliest day that can be selected.
     */
    minYear?: JutroYear;
    /**
     * Callback called when selected year is changed.
     */
    onChange?: (event: MouseEvent<HTMLButtonElement>, value: JutroYear) => void;
};
export type YearsRange = {
    rangeStart: number;
    rangeEnd: number;
};
export declare const jutroYearShape: PropTypes.Requireable<PropTypes.InferProps<{
    year: PropTypes.Validator<number>;
}>>;
