import React from 'react';
import { ComboboxOptionsProps, ListboxOptionsProps } from '@headlessui/react';
export declare const PositionedDropdownOptions: React.ForwardRefExoticComponent<Omit<ListboxOptionsProps<"ul"> | ComboboxOptionsProps<"ul">, "className" | "children"> & {
    children?: React.ReactNode;
    triggerElement?: Element | null | undefined;
    rightAligned?: boolean | undefined;
    fullWidth?: boolean | undefined;
} & React.RefAttributes<HTMLUListElement>>;
