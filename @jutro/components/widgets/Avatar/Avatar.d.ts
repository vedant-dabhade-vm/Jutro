import React from 'react';
import type { IntlMessageShape } from '@jutro/prop-types';
import type { IconType } from '../../internal/Icon/IconAdapter';
export type AvatarProps = React.ComponentPropsWithRef<'button'> & {
    /**
     * Users first and last names, used as component alt text and to display
     * initials if no image is selected
     */
    username?: string;
    /**
     * Icon component or icon name, for instance AccountCircleIcon or `gw-account-circle`
     * Note: icon name passed as a string is deprecated
     */
    icon?: IconType;
    /**
     * On click event handler
     */
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
    /**
     * Additional component styling class name
     */
    className?: string;
    /**
     * Path to user image, preferentially shown before user initials or icon
     */
    imageSource?: string;
    /**
     * Message props(error message/aria-label)
     */
    messageProps?: {
        /**
         * userAvatar message
         */
        userAvatar: IntlMessageShape;
    };
    /**
     * If true, displays user information based on Okta instead of passed props
     */
    useAuthInfo?: boolean;
    /**
     * If true, border will be displayed
     */
    showImageBorder?: boolean;
    /**
     * If true, component rendered as span instead of button
     */
    isNotButton?: boolean;
};
export declare const Avatar: React.FC<AvatarProps>;
