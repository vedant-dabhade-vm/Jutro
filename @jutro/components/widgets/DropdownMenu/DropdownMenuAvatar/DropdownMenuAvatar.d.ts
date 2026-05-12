import React from 'react';
import type { DropdownMenuAvatarBaseProps } from '../types';
export type DropdownMenuAvatarProps = DropdownMenuAvatarBaseProps & {
    /**
     * Additional component styling class name which is passed to the <Avatar /> component
     */
    className?: string;
    /**
     * Used to identify the menu component.
     */
    id: string;
    /**
     * If true, the menu is currently visible
     */
    isOpen?: boolean;
    /**
     * If true, the menu appears above the trigger component
     */
    dropUp?: boolean;
    /**
     * If true, items are aligned to the right edge of the menu.
     */
    alignRight?: boolean;
    /**
     * The component children, wrapped by the dropdown menu avatar component
     */
    children?: React.ReactNode;
    /**
     * Additional CSS class for the dropdown menu avatar auth links
     */
    authLinksClassName?: string;
    /**
     * Optional CSS class for the dropdown menu separator
     */
    separatorClassName?: string;
    /**
     * Callback to be called before Okta logout
     */
    onBeforeLogout?: () => void | Promise<void>;
    /**
     * Optional CSS class for the dropdown menu
     */
    dropdownClassName?: string;
    /**
     * If true, the first menu item gets focused after opening the dropdown menu
     */
    autoFocus?: boolean;
};
/**
 * DropdownMenuAvatar
 */
export declare const DropdownMenuAvatar: React.FC<DropdownMenuAvatarProps>;
