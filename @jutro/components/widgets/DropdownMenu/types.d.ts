import type { KeyboardEvent, MouseEventHandler, MutableRefObject, PropsWithChildren, ReactElement } from 'react';
import type { IntlMessageShape } from '@jutro/prop-types';
import type { IconType } from '../../internal/Icon/IconAdapter';
/**
 * Props passed to the first argument of DropdownMenu renderTrigger callback.
 */
export type DropdownMenuTriggerProps = {
    id: string;
    menuId: string;
    isOpen: boolean;
    ref: MutableRefObject<HTMLButtonElement>;
    'aria-haspopup': boolean;
    'aria-expanded': boolean;
    'aria-label': string;
    title?: string;
    onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
};
/**
 * Type of renderTrigger callback.
 * @type CustomProps is intended for other components that wrap DropdownMenu
 */
export type DropdownMenuTriggerType<CustomProps = unknown> = (props: DropdownMenuTriggerProps & CustomProps, toggleMenu: (open?: boolean) => void) => ReactElement;
export type DropdownMenuChild = ReactElement<PropsWithChildren<{
    id?: string;
    disabled?: boolean;
    onClick?: MouseEventHandler;
    onMouseOver?: () => void;
    onMouseMove?: () => void;
    tabIndex?: number;
}>>;
export type DropdownMenuAvatarBaseProps = {
    /**
     * Menu header title text
     */
    title?: IntlMessageShape;
    /**
     * Menu header subtitle text
     */
    subtitle?: IntlMessageShape;
    /**
     * User's first and last name, used as component alt text and to display initials if no image is selected
     */
    username?: string;
    /**
     * Icon component or icon name, for instance SearchIcon or `gw-search`
     * Note: icon name passed as a string is deprecated
     */
    icon?: IconType;
    /**
     * Path to a user image, preferentially shown before user initials or icon
     */
    imageSource?: string;
    /**
     * Message props (error message/aria-label)
     */
    messageProps?: {
        userAvatar: IntlMessageShape;
    };
    /**
     * If true, display header information from Okta (if available) and the Logout menu link
     */
    useAuthInfo?: boolean;
    /**
     * If true, displays the image border
     */
    showImageBorder?: boolean;
    /**
     * Additional CSS class for the dropdown menu avatar header
     */
    headerClassName?: string;
};
