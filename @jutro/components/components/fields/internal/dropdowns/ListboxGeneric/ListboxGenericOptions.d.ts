import React from 'react';
import { ListboxOptionsProps } from '@headlessui/react';
export declare const ListboxGenericOptions: React.ForwardRefExoticComponent<Omit<ListboxOptionsProps<"ul">, "children"> & {
    children?: React.ReactNode;
    triggerElement?: Element | null | undefined;
    rightAligned?: boolean | undefined;
    fullWidth?: boolean | undefined;
    readOnly?: boolean | undefined;
} & React.RefAttributes<HTMLUListElement>>;
