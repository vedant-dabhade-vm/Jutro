import React from 'react';
import type { IntlMessageShape } from '@jutro/prop-types';
import { IconType } from '../../internal/Icon/IconAdapter';
export type ButtonProps = Omit<React.ComponentPropsWithRef<'button'>, 'aria-label'> & {
    /**
     * Class passed to the button element
     */
    className?: string;
    /**
     * If set to true button is disabled
     * IMPORTANT: this prop overrides the native HTML disabled attribute. In this case button is still tabbable, even when it's disabled
     * @default false
     */
    disabled?: boolean;
    /**
     * If set to true the button will take the full width of its parent container
     * @default false
     */
    fullWidth?: boolean;
    /**
     * If set to true label is not displayed
     * @default false
     */
    hideLabel?: boolean;
    /**
     * Icon component or icon name, for instance SearchIcon or `gw-search`
     * Note: icon name passed as a string is deprecated
     */
    icon?: IconType;
    /**
     * Sets where the icon is placed relative to the text
     * @default left
     */
    iconPosition?: 'left' | 'right';
    /**
     * Label displayed on the button, also passed as a default value to 'aria-label'
     */
    label: IntlMessageShape;
    /**
     * Callback called when button is clicked
     */
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
    /**
     * Renders custom icon
     * @deprecated since 10.9.0, please use `icon` prop instead
     */
    renderIcon?: React.FC;
    /**
     * Sets the size of button (small, medium)
     * @default small
     */
    size?: 'small' | 'medium';
    /**
     * Sets the variant of button to display (primary, secondary, tertiary, neutral, inverse)
     * Note: neutral and inverse variants are applicable to the button with icon only
     * default: primary
     */
    variant?: 'primary' | 'secondary' | 'tertiary' | 'neutral' | 'inverse';
};
