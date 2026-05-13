import React, { ReactNode } from 'react';
import type { IntlMessageShape } from '@jutro/prop-types';
import { IconType } from '../../internal/Icon/IconAdapter';
export type TagProps = {
    /**
     * The id for this Tag
     * @deprecated since v10.1.0
     */
    id?: string;
    /**
     * Callback for icon button click, If not provided, the button isn't rendered
     */
    onClick?: () => void;
    /**
     * Icon component or icon name, for instance SearchIcon or `gw-search`
     * Note: icon name passed as a string is deprecated
     */
    icon?: IconType;
    /**
     * The aria-label value for the tag's icon button, overrides the default one with "delete" or "expand" message
     */
    iconAriaLabel?: IntlMessageShape;
    /**
     * A render prop for adding a custom wrapper for the icon button
     * @deprecated since 10.9.0, please use `icon` prop instead
     */
    renderIcon?: (iconComponent: ReactNode) => ReactNode;
    /**
     * The label for the tag
     */
    label?: IntlMessageShape;
    /**
     * The aria-label for the tag icon button, overrides the default one with "delete" text
     * @deprecated since v10.1.0 Please use iconAriaLabel prop instead.
     */
    ariaLabel?: IntlMessageShape;
    /**
     * Renders the tag as disabled
     */
    disabled?: boolean;
    /**
     * Custom class name for the tag
     */
    className?: string;
    /**
     * Custom class name for the label
     */
    labelClassName?: string;
    /**
     * Custom class name for the icon wrapper
     */
    iconWrapperClassName?: string;
    /**
     * Custom class name for the icon
     */
    iconClassName?: string;
};
/**
 * Tag
 */
export declare const Tag: React.FC<TagProps>;
