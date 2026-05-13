import React from 'react';
import { IntlMessageShape } from '@jutro/prop-types';
export type SelectTagProps = {
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
    onDelete?: React.MouseEventHandler<HTMLSpanElement>;
    onKeyDown?: React.KeyboardEventHandler<HTMLButtonElement>;
    label: IntlMessageShape;
    hidden?: boolean;
    expandMode?: boolean;
    disabled?: boolean;
    index?: number;
};
export declare const SelectTag: React.FC<SelectTagProps>;
