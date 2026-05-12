import React from 'react';
import { IntlShape } from '@jutro/locale';
import type { FormattedDateRangeProps } from './types';
/**
 * The `FormattedDateRange` component is used to render `Date` values
 * localized and in specific preset formats
 */
export declare const FormattedDateRange: React.FC<FormattedDateRangeProps>;
/**
 * Imperative API for formatting date ranges using current locale
 */
export declare function formatDateRange(intl: IntlShape, props: FormattedDateRangeProps, dateRangeObject?: {
    startDate?: Date;
    endDate?: Date;
    separator?: string;
}): string;
