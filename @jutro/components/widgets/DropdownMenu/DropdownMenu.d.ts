import React from 'react';
import { IntlMessageShape } from '@jutro/prop-types';
import { PopperProps } from '../Popper/Popper';
import { DropdownMenuTriggerType } from './types';
export type DropdownMenuProps = {
    /**
     * Used to identify the menu component
     */
    id: string;
    /**
     * Function to render a trigger element. The trigger element takes three arguments:
     * - An object of props for the component
     * - An onCLick callback function
     * - A boolean variable to control the state of visibility, like `isVisible`
     */
    renderTrigger?: DropdownMenuTriggerType;
    /**
     * If true, the menu is currently visible
     */
    isOpen?: boolean;
    /**
     * If true, the menu appears above the trigger component
     */
    dropUp?: boolean;
    /**
     * If true, items are aligned to the right edge of the menu
     */
    alignRight?: boolean;
    /**
     * Override class for the dropdown menu
     */
    className?: string;
    /**
     * Override class for the inner menu of the dropdown menu
     */
    menuClassName?: string;
    /**
     * The component children wrapped by the dropdown menu component
     */
    children?: React.ReactNode | React.ReactNode[];
    /**
     * If true, the root element is considered as the currently active one
     */
    focused?: boolean;
    /**
     * Optional id of the component instance that's supposed be to currently opened.
     * Mostly useful when rendering multiple instances next to each other (e.g., within a Header)
     */
    openMenuId?: string;
    /**
     * Optional callback that's supposed to be triggered when menu gets opened
     */
    onMenuOpen?: () => void;
    /**
     * Optional callback that's supposed to be triggered when menu gets closed
     */
    onMenuClose?: () => void;
    /**
     * (Optional) If true, sets the title of the selected value to be the same as the selected item text
     */
    keepContext?: boolean;
    /**
     * Optional extra popper configuration to overwrite popper defaults
     */
    popperOptions?: PopperProps['popperOptions'];
    /**
     * Aria label for the trigger button
     */
    triggerAriaLabel?: IntlMessageShape;
    /**
     * If true, the first menu item gets focused after opening the dropdown menu
     */
    autoFocus?: boolean;
};
/**
 * A dropdown menu where you can add your actions to each item.
 */
export declare const DropdownMenu: React.FC<DropdownMenuProps>;
