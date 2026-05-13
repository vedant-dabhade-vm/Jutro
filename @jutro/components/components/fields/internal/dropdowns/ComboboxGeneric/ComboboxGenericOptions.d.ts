import React from 'react';
import { ComboboxOptionsProps } from '@headlessui/react';
export declare const ComboboxGenericOptions: React.ForwardRefExoticComponent<Omit<ComboboxOptionsProps<"ul">, "children"> & {
    children?: React.ReactNode;
    triggerElement?: Element | null | undefined;
    rightAligned?: boolean | undefined;
    fullWidth?: boolean | undefined;
    readOnly?: boolean | undefined;
} & React.RefAttributes<HTMLUListElement>>;
