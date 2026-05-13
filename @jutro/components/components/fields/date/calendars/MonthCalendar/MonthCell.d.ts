import React from 'react';
import { JutroMonth } from '../../types';
import type { ButtonProps } from '../../../../Button/types';
import { MonthCalendarProps } from './types';
type MonthCellProps = Pick<MonthCalendarProps, 'maxMonth' | 'minMonth' | 'onChange'> & {
    focusedMonth: JutroMonth;
    selectedMonth?: JutroMonth;
    month: JutroMonth;
    monthName: string;
    autofocusable?: boolean;
} & Pick<ButtonProps, 'onFocus'>;
export declare const MonthCell: React.FC<MonthCellProps>;
export {};
