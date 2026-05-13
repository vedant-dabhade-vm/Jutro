import React, { ReactElement } from 'react';
import { useMultipleSelectionFocusUtils } from '../../hooks/useMultipleSelectionFocusUtils';
import { SelectValue } from '../../types';
export type MultipleComboboxValueProps<TValue extends SelectValue> = {
    value: TValue[];
    onChange: (newValue: TValue[]) => void;
    placeholder?: string;
    isExpanded: boolean;
    onExpand: () => void;
    collapsedTags: number;
    disabled?: boolean;
    focusUtils: ReturnType<typeof useMultipleSelectionFocusUtils>;
    containerRef: React.RefObject<HTMLDivElement | null>;
    'aria-invalid'?: boolean;
    'aria-errormessage'?: string;
    'aria-required'?: boolean;
    onTagKeyDown?: React.KeyboardEventHandler<HTMLButtonElement>;
};
export declare const MultipleComboboxValue: <TValue extends SelectValue>({ value, onChange, disabled, focusUtils, containerRef, isExpanded, collapsedTags, onExpand, onTagKeyDown, }: MultipleComboboxValueProps<TValue>) => ReactElement;
