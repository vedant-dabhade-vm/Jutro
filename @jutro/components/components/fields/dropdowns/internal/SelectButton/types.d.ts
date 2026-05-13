import type { InputHTMLAttributes } from 'react';
import { FieldCommonProps } from '../../../internal/FieldLayout/types';
import { SelectProps } from '../../Select/types';
import { SelectValue } from '../../types';
type SelectButtonOwnProps<TValue extends SelectValue> = Pick<FieldCommonProps, 'fieldMessagesProps'> & Pick<SelectProps<TValue>, 'placeholder' | 'onFocus' | 'onBlur'> & {
    value: TValue | null;
    properId: string;
    open: boolean;
    properDisabled?: boolean;
    label: {
        accessibleLabel: string;
        internalLabel: string;
    };
};
export type SelectButtonProps<TValue extends SelectValue> = Omit<InputHTMLAttributes<HTMLInputElement>, keyof SelectButtonOwnProps<TValue>> & SelectButtonOwnProps<TValue>;
export {};
