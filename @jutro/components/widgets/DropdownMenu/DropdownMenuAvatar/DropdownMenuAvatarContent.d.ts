import React from 'react';
import type { DropdownMenuAvatarBaseProps } from '../types';
export type DropdownMenuAvatarContentProps = DropdownMenuAvatarBaseProps & {
    /**
     * Additional component styling class name
     */
    className?: string;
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
};
export declare const DropdownMenuAvatarContent: React.FC<DropdownMenuAvatarContentProps>;
