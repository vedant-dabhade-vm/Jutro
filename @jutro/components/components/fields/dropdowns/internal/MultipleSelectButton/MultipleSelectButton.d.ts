import React, { JSX } from 'react';
import { SelectValue } from '../../types';
import { MultipleSelectButtonProps } from './types';
export declare const MultipleSelectButton: <TValue extends SelectValue>(props: Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "label" | "onChange" | "placeholder" | "open" | "fieldMessagesProps" | "properId" | "properDisabled" | "focusUtils" | "onTagKeyDown" | "properReadOnly" | "wrapperRef"> & Pick<import("../../../internal/FieldLayout/types").FieldCommonProps, "fieldMessagesProps"> & Pick<import("../..").SelectProps<TValue>, "placeholder"> & {
    value: TValue[];
    properId: string;
    open: boolean;
    properDisabled?: boolean | undefined;
    properReadOnly?: boolean | undefined;
    label: {
        accessibleLabel: string;
        internalLabel: string;
    };
    wrapperRef: React.RefObject<HTMLDivElement>;
    focusUtils: {
        moveFocusToFirstTag: () => void;
        moveFocusToLastTag: () => void;
        moveFocusDropdownTriggerElement: () => void;
        moveFocusToOptionsElement: () => void;
        moveTagFocusToLeft: (event: React.KeyboardEvent<HTMLElement>) => void;
        moveTagFocusToRight: (event: React.KeyboardEvent<HTMLElement>) => void;
        moveFocusToPreviousTag: (event: React.KeyboardEvent<HTMLElement>, tagsContainerRef: React.MutableRefObject<HTMLDivElement | null>) => void;
        moveFocusToTagAtIndex: (tagIndex: number, tagsContainerRef: React.MutableRefObject<HTMLDivElement | null>) => void;
    };
    onChange: import("../../../../..").FieldOnChangeProp<TValue[], undefined, undefined>;
    onTagKeyDown?: React.KeyboardEventHandler<HTMLButtonElement> | undefined;
} & {
    ref?: React.ForwardedRef<HTMLInputElement> | undefined;
}) => JSX.Element;
