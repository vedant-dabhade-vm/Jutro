import React, { ReactNode } from 'react';
import type { BreakpointConsumerProps } from '@jutro/layout';
import type { ButtonProps } from '@jutro/components/internal';
import { IntlMessageShape, IntlToShape } from '@jutro/prop-types';
export type ButtonLinkBaseProps = Omit<React.ComponentPropsWithRef<'button' | 'a'>, 'type' | 'children'> & ButtonProps & {
    /**
     * The replace prop will replace the current entry in the history stack
     */
    replace?: boolean;
    /**
     * The destination path when the promise is resolved; can be an object like `<Link to>`.
     * Use this for paths internal to the application.
     */
    to?: IntlToShape;
    /**
     * The destination path when promise is resolved.
     * Use this for paths external to the application.
     */
    href?: IntlMessageShape;
    /**
     * Get ref to the inner rendered `<a>` or `<button>`
     * @deprecated Please use ref instead (See more: https://reactjs.org/docs/refs-and-the-dom.html)
     */
    innerRef?: React.RefObject<HTMLButtonElement | HTMLAnchorElement>;
    /**
     * The child element wrapped in the component
     */
    children?: ReactNode | IntlMessageShape;
    /**
     * Callback when the button is clicked
     */
    onClick?: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
    /**
     * CSS class name for this component
     */
    className?: string;
    /**
     * Defines if relative routes without leading slash are allowed
     */
    allowNoLeadingSlash?: boolean;
    /**
     * Where to display the linked URL. Used only for external paths.
     */
    target?: string;
};
export type ButtonLinkProps = BreakpointConsumerProps<ButtonLinkBaseProps>;
export declare const ButtonLink: React.ForwardRefExoticComponent<Omit<ButtonLinkProps, "ref"> & React.RefAttributes<HTMLAnchorElement | HTMLButtonElement>>;
