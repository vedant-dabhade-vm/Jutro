import React from 'react';
export type HeaderProps = {
    /**
     * Additional class names for the component
     */
    className?: string;
    /**
     * Additional class name for children container
     */
    containerClassName?: string;
    /**
     * Sets the position to sticky
     */
    sticky?: boolean;
    /**
     * If set to true content will span the whole width of the header
     */
    fluid?: boolean;
};
/**
 * Children of header, such as buttons, icons, and search boxes. The immediate children
 * are laid out in a flexbox with space-between and it is up to the individual children
 * to grow/shrink as appropriate.
 */
export declare const Header: React.FC<React.ComponentProps<'header'> & HeaderProps>;
