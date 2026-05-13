import React from 'react';
import { JutroYear } from '../../types';
import type { ButtonProps } from '../../../../Button/types';
import { YearCalendarProps } from './types';
export type YearCellProps = Pick<YearCalendarProps, 'maxYear' | 'minYear' | 'onChange'> & {
    focusedYear: JutroYear;
    year: JutroYear;
    selectedYear?: JutroYear;
    autofocusable?: boolean;
} & Pick<ButtonProps, 'onFocus'>;
export declare const YearCell: React.FC<YearCellProps>;
