import React from 'react';
import type { AnchorHTMLAttributes, ForwardedRef, HTMLAttributes } from 'react';
import type { IconType } from '../../internal/Icon/IconAdapter';
type HTMLElementProps = HTMLAttributes<HTMLElement>;
type AnchorProps = AnchorHTMLAttributes<HTMLAnchorElement>;
export type LinkProps<T extends HTMLElementProps = AnchorProps> = {
    /**
     * The component children.
     */
    children?: React.ReactNode;
    /**
     * If `true`, the link is disabled.
     */
    disabled?: boolean;
    /**
     * Icon component or icon name, for instance SearchIcon or `gw-search`
     * Note: icon name passed as a string is deprecated
     */
    icon?: IconType;
    /**
     * Where the icon is placed relative to the text.
     */
    iconPosition?: 'left' | 'right';
    /**
     * Custom element or component to render the top-level node.
     */
    component?: string | React.ComponentType<T>;
} & T;
export declare const Link: <T extends HTMLElementProps = AnchorProps>(props: {
    /**
     * The component children.
     */
    children?: React.ReactNode;
    /**
     * If `true`, the link is disabled.
     */
    disabled?: boolean | undefined;
    /**
     * Icon component or icon name, for instance SearchIcon or `gw-search`
     * Note: icon name passed as a string is deprecated
     */
    icon?: IconType | undefined;
    /**
     * Where the icon is placed relative to the text.
     */
    iconPosition?: "left" | "right" | undefined;
    /**
     * Custom element or component to render the top-level node.
     */
    component?: string | React.ComponentType<T> | undefined;
} & T & {
    ref?: React.ForwardedRef<HTMLAnchorElement> | undefined;
}) => React.ReactElement;
export {};
