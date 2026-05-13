import React from 'react';
import { DateField } from '../DateField/DateField_DEPRECATED';
type CustomHeaderProps = Parameters<Exclude<React.ComponentProps<typeof DateField>['renderCustomHeader'], undefined>>[0] & {
    selectedYear: number;
    onClick: () => void;
    monthPickerActive?: boolean;
};
export declare const MonthYearFieldCustomHeader: React.JSXElementConstructor<CustomHeaderProps>;
export {};
