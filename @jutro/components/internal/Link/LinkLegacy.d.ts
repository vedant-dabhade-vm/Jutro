import React from 'react';
import type { History } from 'history';
import type { ComponentPropsWithRef, MouseEvent, WeakValidationMap } from 'react';
import type { BreakpointConsumerProps } from '@jutro/layout';
import { WithNoDeprecationWarning } from '@jutro/platform';
import type { IntlMessageShape, IntlToShape } from '@jutro/prop-types';
import { IconType } from '../Icon/IconAdapter';
type LinkBaseProps = {
    /**
     * The id for the link element
     * @deprecated since v10.1.0 Please do not use id prop. It will be removed in the future
     */
    id?: string;
    /**
     *  The children elements to render inside the Link
     */
    children?: React.ReactNode | IntlMessageShape;
    /**
     * CSS class name for this component
     */
    className?: string;
    /**
     * If `true`, this link is disabled
     */
    disabled?: boolean;
    /**
     * Icon component or icon name, for instance SearchIcon or `gw-search`
     * Note: icon name passed as a string is deprecated
     */
    icon?: IconType;
    /**
     * If true, the link is displayed inline and not as a block element
     */
    inline?: boolean;
    /**
     * Where the icon is placed relative to the text
     */
    iconPosition?: 'left' | 'right';
    /**
     * Callback when the link is clicked
     */
    onClick?: (evt: MouseEvent<HTMLLinkElement>) => void;
    /**
     * @deprecated since 10.9.0
     * Callback when the link is focused and keyboard key pressed
     */
    onKeyPress?: (evt: KeyboardEvent) => void;
    /**
     * Callback when the link is focused and keyboard key down
     */
    onKeyDown?: (evt: KeyboardEvent) => void;
    /**
     * The destination path when the link is clicked.
     * Use this for paths internal to the application.
     */
    to?: IntlToShape;
    /**
     * The destination path when the link is clicked.
     * Use this for paths external to the application.
     */
    href?: IntlMessageShape;
    /**
     * Where to display the linked URL. Used only for external paths.
     */
    target?: string;
    /**
     * The relationship (`rel`) attribute of the linked URL. Used only for external paths.
     */
    rel?: string;
    /**
     * CSS class name for the link text
     * @deprecated since v10.1.0 Please do not use textClassName prop. It will be removed in the future
     */
    textClassName?: string;
    /**
     * CSS class name for element when it is active
     * @deprecated since v10.1.0 Please do not use activeClassName prop. It will be removed in the future
     */
    activeClassName?: string;
    /**
     * When true, the `activeClassName` will only be applied if location is matched exactly
     * @deprecated since v10.1.0 Please do not use exact prop. It will be removed in the future
     */
    exact?: boolean;
    /**
     * Specific router history to use for navigation
     */
    history?: History;
};
export type LinkProps = Omit<ComponentPropsWithRef<'link'>, 'href' | 'children'> & BreakpointConsumerProps<LinkBaseProps>;
/**
 * Link component
 */
export declare const LinkLegacy: React.FC<WithNoDeprecationWarning<LinkProps>>;
export declare const linkPropTypes: WeakValidationMap<LinkProps>;
export {};
