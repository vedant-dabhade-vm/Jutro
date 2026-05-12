import React, { FunctionComponent } from 'react';
import PropTypes from 'prop-types';
import { IntlShape } from '@jutro/locale';
import { IntlMessageShape } from '@jutro/prop-types';
import { FormattedDateProps } from './types';
export declare const formattedDatePropTypes: {
    /**
     * The date to display
     */
    date: PropTypes.Requireable<Date>;
    /**
     * The value to display in the format of string|number|object
     */
    value: React.Requireable<import("@jutro/prop-types").DateValueShape>;
    /**
     * The string to display if 'date' is undefined/null
     */
    placeholder: PropTypes.Requireable<IntlMessageShape>;
    /**
     * The date format: 'vshort', 'short', 'long', 'abbreviated', 'full'
     */
    displayFormat: PropTypes.Requireable<import("@jutro/prop-types").DateFormats>;
    /**
     * Format of the date displayed when the value is edited.
     * Used to retrieve tokens that should be displayed.
     */
    inputFormat: PropTypes.Requireable<string>;
    /**
     * If true, date won't be converted to defaultTimezone.
     * Use if date is already converted to desired time zone.
     */
    skipTimeZone: PropTypes.Requireable<boolean>;
};
/**
 * The `FormattedDate` component is used to render `Date` values
 * localized and in specific preset formats, e.g. short or long.
 */
export declare const FormattedDate: FunctionComponent<FormattedDateProps>;
/**
 * Imperative API for formatting date using current locale
 */
export declare function formatDate(intl: IntlShape, props: FormattedDateProps, date?: Date): string | IntlMessageShape;
