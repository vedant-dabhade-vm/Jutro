import React from 'react';
import { IntlMessageShape } from '@jutro/prop-types';
export type DropdownMenuHeaderProps = {
    /**
     * Used to identify the dropdown menu header component
     */
    id?: string;
    /**
     * The element node representing the header title, in most cases it will be a plain string.
     */
    title?: React.ReactNode | IntlMessageShape;
    /**
     * The component children, wrapped by the dropdown menu header component.
     */
    children?: React.ReactNode;
};
export declare const DropdownMenuHeader: React.FC<DropdownMenuHeaderProps>;
