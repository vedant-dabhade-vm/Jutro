import { DateFormats, DateValueShape, IntlMessageShape } from '@jutro/prop-types';
type ValueComponentProps = {
    /**
     * Used to identify the component
     */
    id?: string;
    /**
     * CSS class name for this component
     */
    className?: string;
    /**
     * Hint path to value
     */
    path?: string;
    /**
     * The html tag to use when rendering the outermost element of this component
     */
    tag?: string;
    /**
     *  Optional prefix message to be attached in front of the value
     */
    prefix?: IntlMessageShape;
    /**
     *  Optional suffix message to be attached at the end the value
     */
    suffix?: IntlMessageShape;
};
export type FormattedDateProps = {
    /**
     * The date to display
     */
    date?: Date;
    /**
     * The value to display in the format of string|number|object
     */
    value?: DateValueShape;
    /**
     * The string to display if 'date' is undefined/null
     */
    placeholder?: IntlMessageShape;
    /**
     * The date format: 'vshort', 'short', 'long', 'abbreviated', 'full'
     */
    displayFormat?: DateFormats;
    /**
     * Format of the date displayed when the value is edited.
     * Used to retrieve tokens that should be displayed.
     */
    inputFormat?: string;
    /**
     * If true, date won't be converted to defaultTimezone.
     * Use if date is already converted to desired time zone.
     */
    skipTimeZone?: boolean;
};
export type DateValueProps = ValueComponentProps & FormattedDateProps;
export type FormattedDateRangeProps = {
    /**
     * The start date to display
     */
    startDate?: Date;
    /**
     * The end date to display
     */
    endDate?: Date;
    /**
     * Start value to display in the format of string|number|object
     */
    startValue?: DateValueShape;
    /**
     * End value to display in the format of string|number|object
     */
    endValue?: DateValueShape;
    /**
     * The string to display if start or end 'date' is undefined/null
     */
    placeholder?: IntlMessageShape;
    /**
     * The date format: 'short' or 'long'
     */
    displayFormat?: DateFormats;
    /**
     * The range separator (between start and end date)
     */
    separator?: string;
};
export {};
