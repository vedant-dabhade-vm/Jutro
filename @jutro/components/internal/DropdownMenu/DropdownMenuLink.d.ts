import React, { ReactNode } from 'react';
import { IntlMessageShape, IntlToShape } from '@jutro/prop-types';
import type { IconType } from '../../internal/Icon/IconAdapter';
export type DropdownMenuLinkProps = Omit<React.ComponentPropsWithoutRef<'a'>, 'href' | 'children'> & {
    /**
     * Used to identify the dropdown menu link component
     */
    id?: string;
    /**
     * Internal link
     */
    to?: IntlToShape;
    /**
     * External link
     */
    href?: IntlMessageShape;
    /**
     * Specifies where to open the external link, like the HTML `target` attribute
     */
    target?: string;
    /**
     * Specifies the relationship between the current and an external document, like the HTML `rel` attribute
     */
    rel?: string;
    /**
     * If true, this link is disabled
     */
    disabled?: boolean;
    /**
     * If true, the link is considered as the currently active one
     */
    focused?: boolean;
    /**
     * The class name of the link
     */
    className?: string;
    /**
     * The class to give the link when it is active
     */
    activeClassName?: string;
    /**
     * If true, this link is visible
     */
    visible?: boolean;
    /**
     * On link click event handler
     */
    onClick?: React.MouseEventHandler<HTMLAnchorElement>;
    /**
     *  The children elements to render inside of the DropdownMenuLink
     */
    children?: ReactNode | IntlMessageShape;
    /**
     * Icon component or icon name, for instance SearchIcon or `gw-search`
     * Note: icon name passed as a string is deprecated
     */
    icon?: IconType;
    /**
     * Where the icon is placed relative to the text
     */
    iconPosition?: 'left' | 'right';
    /**
     * Additional class names for icon
     */
    iconClassName?: string;
};
/**
 * DropdownMenuLink
 */
export declare const DropdownMenuLink: React.FC<DropdownMenuLinkProps>;
