import React from 'react';
import type { InputHTMLAttributes } from 'react';
import { FieldCommonProps } from '../../../internal/FieldLayout/types';
import { FieldOnChangeProp } from '../../../internal/InputGeneric/types';
import { useMultipleSelectionFocusUtils } from '../../hooks/useMultipleSelectionFocusUtils';
import { SelectProps } from '../../Select/types';
import { SelectValue } from '../../types';
type MultipleSelectButtonOwnProps<TValue extends SelectValue> = Pick<FieldCommonProps, 'fieldMessagesProps'> & Pick<SelectProps<TValue>, 'placeholder'> & {
    value: TValue[];
    properId: string;
    open: boolean;
    properDisabled?: boolean;
    properReadOnly?: boolean;
    label: {
        accessibleLabel: string;
        internalLabel: string;
    };
    wrapperRef: React.RefObject<HTMLDivElement>;
    focusUtils: ReturnType<typeof useMultipleSelectionFocusUtils>;
    onChange: FieldOnChangeProp<TValue[], undefined>;
    onTagKeyDown?: React.KeyboardEventHandler<HTMLButtonElement>;
};
export type MultipleSelectButtonProps<TValue extends SelectValue> = Omit<InputHTMLAttributes<HTMLInputElement>, keyof MultipleSelectButtonOwnProps<TValue>> & MultipleSelectButtonOwnProps<TValue>;
export {};
