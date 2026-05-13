import React from 'react';
type BurgerSidebarProps = {
    /**
     * Sidebar state
     */
    isOpen?: boolean;
    /**
     * Sidebar content
     */
    burgerContent?: React.ReactNode[];
    /**
     * An optional CSS class for the burger sidebar separator
     */
    separatorClassName?: string;
};
/**
 * BurgerSidebar renders content of burger menu in a sidebar
 */
export declare const BurgerSidebar: React.FC<BurgerSidebarProps>;
export {};
