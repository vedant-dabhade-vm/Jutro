import React from 'react';
import { IntlMessageShape, LinkPropTypes } from '@jutro/prop-types';
export type PopoverContainerProps = {
    /**
     * Popover Container title
     */
    title?: IntlMessageShape;
    /**
     * Description for the header link
     */
    headerLink?: LinkPropTypes;
    /**
     * Description for the footer link
     */
    footerLink?: LinkPropTypes;
    /**
     * CSS class name for this component
     */
    className?: string;
    /**
     * Popover Container content
     */
    children?: React.ReactNode | React.ReactNode[];
    /**
     * Map of CSS class names for overriding individual parts of component's styles
     */
    internalClassNames?: {
        /**
         * CSS class name for popover header
         */
        header?: string;
        /**
         * CSS class name for popover title
         */
        title?: string;
        /**
         * CSS class name for popover header link
         */
        headerLink?: string;
        /**
         * CSS class name for popover body
         */
        body?: string;
        /**
         * CSS class name for popover footer
         */
        footer?: string;
        /**
         * CSS class name for popover footer link
         */
        footerLink?: string;
    };
    /**
     * When set to true, hides the header
     */
    hideHeader?: boolean;
    /**
     * When set to true, hides the footer
     */
    hideFooter?: boolean;
};
export declare const PopoverContainer: React.FC<PopoverContainerProps>;
