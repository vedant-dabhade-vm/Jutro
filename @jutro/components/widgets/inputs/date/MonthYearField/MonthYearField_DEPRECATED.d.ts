import React from 'react';
import type { IntlMessageShape } from '@jutro/prop-types';
import type { DateFieldProps } from '../types';
export type MonthYearFieldProps = Omit<DateFieldProps, 'label'> & {
    /**
     * Label text to display or use for screen reader
     */
    label: IntlMessageShape;
    /**
     * If true, user will be first asked to pick year then month
     */
    selectYearFirst?: boolean;
};
export declare const MonthYearFieldInternal: React.FC<MonthYearFieldProps>;
/**
 * @deprecated since v10.5.0
 */
export declare const MonthYearField: React.FC<MonthYearFieldProps>;
