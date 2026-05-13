import React, { JSX, ReactNode } from 'react';
import { IntlMessageShape } from '@jutro/prop-types';
import type { IconType } from '../Icon/IconAdapter';
export declare const buttonTypes: readonly ["filled", "outlined", "text"];
export declare const buttonActionTypes: readonly ["button", "submit", "reset"];
export declare const buttonSizes: readonly ["small", "medium"];
export declare const buttonIconPositions: readonly ["left", "right"];
type ButtonType = (typeof buttonTypes)[number];
type ButtonActionType = (typeof buttonActionTypes)[number];
type ButtonSize = (typeof buttonSizes)[number];
type ButtonIconPosition = (typeof buttonIconPositions)[number];
export type ButtonProps = Omit<React.ComponentPropsWithRef<'button' | 'a'>, 'type' | 'children'> & {
    /**
     * Optional string id for button
     */
    id?: string;
    /**
     *  The children elements to render inside of the Button
     */
    children?: ReactNode | IntlMessageShape;
    /**
     * CSS class name for this component
     */
    className?: string;
    /**
     * CSS class name for icon
     */
    iconClassName?: string;
    /**
     * If `true`, this button is disabled
     */
    disabled?: boolean;
    /**
     * If `true`, the button expands to the available width
     */
    fullWidth?: boolean;
    /**
     * Icon component or icon name, for instance SearchIcon or `gw-search`
     * Note: icon name passed as a string is deprecated
     */
    icon?: IconType;
    /**
     * Where the icon is placed relative to the text
     */
    iconPosition?: ButtonIconPosition;
    /**
     * Callback when button is clicked
     */
    onClick?: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
    /**
     * Callback to wrap button content
     */
    renderContent?: (content: JSX.Element) => ReactNode;
    /**
     * Allows you to select the smaller or larger variant
     */
    size?: ButtonSize;
    /**
     * Sets the "type" of button to display (filled, outlined, text)
     */
    type?: ButtonType;
    /**
     *  If this prop is used, an `<a>` tag will be used instead of `<button>`
     *  and this will be the href passed to the `<a>` tag used.
     */
    href?: IntlMessageShape;
    /**
     * The type of action that this button performs
     */
    actionType?: ButtonActionType;
};
/**
 * @type {React.ForwardRefExoticComponent<PropTypes.InferProps<typeof buttonPropTypes> & Omit<React.HTMLProps<HTMLElement>>, 'size'>}
 */
export declare const ButtonLegacy: React.ForwardRefExoticComponent<Omit<ButtonProps, "ref"> & React.RefAttributes<HTMLAnchorElement | HTMLButtonElement>>;
export {};
