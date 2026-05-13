import React from 'react';
import { DropdownMenuLink } from '@jutro/components/internal';
type BurgerMenuLinkProps = React.ComponentProps<typeof DropdownMenuLink> & {
    /**
     * Component unique identifier
     */
    id: string;
    /**
     * If true, does not render a separator
     */
    hideSeparator?: boolean;
    /**
     * Optional CSS class for the burger sidebar item separator
     */
    separatorClassName?: string;
    /**
     * The content of the item
     */
    children?: React.ReactNode;
};
/**
 * BurgerMenuLink renders single burger menu content element as a DropdownMenuLink
 */
export declare const BurgerMenuLink: React.FC<BurgerMenuLinkProps>;
export {};
