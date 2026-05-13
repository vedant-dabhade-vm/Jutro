import React from 'react';
import { ComboboxInputProps } from '@headlessui/react';
export declare const ComboboxGenericInput: React.ForwardRefExoticComponent<Pick<ComboboxInputProps<React.ElementType<any, keyof React.JSX.IntrinsicElements>, unknown>, "onChange" | "displayValue"> & {
    inputState?: "error" | undefined;
    removeInputStyling?: boolean | undefined;
} & React.InputHTMLAttributes<HTMLInputElement> & {
    comboboxRef?: React.MutableRefObject<HTMLInputElement | null> | undefined;
    optionsRef?: React.MutableRefObject<HTMLUListElement | null> | undefined;
} & React.RefAttributes<HTMLDivElement>>;
