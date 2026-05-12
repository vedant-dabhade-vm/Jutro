import React, { HTMLAttributes } from 'react';
type BurgerMenuItemProps = {
    /**
     * Component unique identifier
     */
    id: string;
    /**
     * If true, does not render a separator
     */
    hideSeparator?: boolean;
    /**
     * If true, item will be rendered without "interactive item" styling.
     * This does not affect any attached event handlers
     */
    isContainerOnly?: boolean;
    /**
     * Optional CSS class for the menu item
     */
    className?: string;
    /**
     * Optional CSS class for the menu item separator
     */
    separatorClassName?: string;
    /**
     * HTML tag which will be used to render item. Defaults to 'div'
     */
    tag?: React.ElementType;
    /**
     * If true, clicking this item will cause menu to be closed if this item does not change browser location.
     * This overwrites closeOnItemClick prop from burger menu.
     * Note that if item changes browser location, menu will always be closed.
     */
    closeOnClick?: boolean;
};
/**
 * BurgerMenuLink renders single burger menu content element
 */
export declare const BurgerMenuItem: React.FC<BurgerMenuItemProps & HTMLAttributes<never>>;
export {};
