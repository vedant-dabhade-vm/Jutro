import React from 'react';
type Props = {
    /**
     * Id of the icon
     */
    id?: string;
    /**
     * CSS class name for this component
     */
    className?: string | null;
    /**
     * Icon name (gw-*) to be used
     */
    icon: string;
    /**
     * Icon color to be used
     */
    color?: string | null;
    /**
     * Set of custom props, do not set this field directly - this is a placeholder for the rest of properties
     */
    _rest?: unknown;
};
export declare const IconSVG: React.MemoExoticComponent<React.ForwardRefExoticComponent<Props & React.RefAttributes<unknown>>>;
export {};
