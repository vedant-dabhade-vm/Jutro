import React, { ReactElement } from 'react';
import { useMultipleSelectionFocusUtils } from '../../hooks/useMultipleSelectionFocusUtils';
import { SelectValue } from '../../types';
export type MultipleSelectValueProps<TValue extends SelectValue> = {
    value: TValue[];
    onChange: (newValue: TValue[]) => void;
    placeholder?: string;
    disabled?: boolean;
    focusUtils: ReturnType<typeof useMultipleSelectionFocusUtils>;
    containerRef: React.RefObject<HTMLDivElement | null>;
    onTagKeyDown?: React.KeyboardEventHandler<HTMLButtonElement>;
    'aria-invalid'?: boolean;
    'aria-errormessage'?: string;
    'aria-required'?: boolean;
};
export declare const MultipleSelectValue: <TValue extends SelectValue>({ value, onChange, placeholder, disabled, focusUtils, containerRef, onTagKeyDown, ...ariaProps }: MultipleSelectValueProps<TValue>) => ReactElement;
