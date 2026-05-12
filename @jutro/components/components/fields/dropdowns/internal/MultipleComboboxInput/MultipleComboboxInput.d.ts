import React, { JSX } from 'react';
import { ComboboxInputProps } from '@headlessui/react';
import { TextInputProps } from '../../../internal/InputGeneric/types';
import { SelectValue } from '../../types';
export declare const MultipleComboboxInput: <TValue extends SelectValue, TTag extends React.ElementType<any, keyof JSX.IntrinsicElements> = "input">(props: Pick<ComboboxInputProps<TTag, TValue>, "displayValue"> & Omit<TextInputProps, "value" | "onChange"> & {
    value: TValue[];
    onChange: (dropdownValue: TValue[]) => void;
    onSearch?: React.ChangeEventHandler<HTMLInputElement> | undefined;
} & {
    inputRef: React.MutableRefObject<HTMLInputElement | null>;
    optionsRef: React.MutableRefObject<HTMLUListElement | null>;
} & {
    ref: React.Ref<HTMLDivElement | null>;
}) => JSX.Element;
