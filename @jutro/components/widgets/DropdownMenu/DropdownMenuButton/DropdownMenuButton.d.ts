import React, { ReactNode } from 'react';
import { IntlMessageShape } from '@jutro/prop-types';
import type { IconType } from '../../../internal/Icon/IconAdapter';
export type DropdownMenuButtonProps = {
    /**
     * Used to identify the menu component
     */
    id: string;
    /**
     * Content to be rendered as the 'children' for the 'Button' component
     */
    buttonText?: ReactNode | IntlMessageShape;
    /**
     * If true, the menu is currently opened
     */
    isOpen?: boolean;
    /**
     * If true, the menu appears above the trigger component.
     */
    dropUp?: boolean;
    /**
     * If true, menu items are aligned to the right edge of the menu.
     */
    alignRight?: boolean;
    /**
     * Custom class name for wrapper element
     */
    className?: string;
    /**
     * Override class for the inner menu of the dropdown menu
     */
    menuClassName?: string;
    /**
     * Custom class name for toggle button
     */
    toggleButtonClassName?: string;
    /**
     * The component children, wrapped by the dropdown menu button component
     */
    children: ReactNode;
    /**
     * Icon component or icon name, for instance SearchIcon or `gw-search` displayed inside toggle button
     * Note: icon name passed as a string is deprecated
     */
    icon?: IconType;
    /**
     * If true, the first menu item gets focused after opening the dropdown menu
     */
    autoFocus?: boolean;
    /**
     * If true, expands button container to parent's boundaries
     */
    fullWidth?: boolean;
};
/**
 * DropdownMenuButton
 */
export declare const DropdownMenuButton: React.FC<DropdownMenuButtonProps>;
