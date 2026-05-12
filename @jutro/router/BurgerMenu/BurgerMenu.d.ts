import React from 'react';
type BurgerMenuProps = {
    /**
     * CSS class name for this component
     */
    className?: string;
    /**
     * Sidebar content
     */
    burgerContent?: React.ReactNode[];
    /**
     * An optional CSS class for the burger sidebar separator
     */
    separatorClassName?: string;
    /**
     * An optional CSS class for the burger menu button
     */
    buttonClassName?: string;
    /**
     * If true, clicking items (BurgerMenuItem) which does not change browser location, will cause menu to be closed.
     * This can be overwritten per item by setting closeOnClick prop on it.
     * Note that if item changes browser location, menu will always be closed.
     */
    closeOnItemClick?: boolean;
};
/**
 * BurgerMenu component renders burger menu
 */
export declare const BurgerMenu: React.FC<BurgerMenuProps>;
export {};
