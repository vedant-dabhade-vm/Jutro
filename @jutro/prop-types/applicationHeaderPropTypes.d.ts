import React, { JSXElementConstructor, ReactElement, WeakValidationMap } from 'react';
import { AppSwitcherItems } from './appSwitcherRoutePropTypes';
import { AvailableValuesIdDisplayNameObject } from './availableValuePropTypes';
import { AvatarPropTypes } from './avatarPropTypes';
import { ContextSwitcherPropTypes, RenderContextSwitcher } from './contextSwitcherPropTypes';
import { DropdownMenuLinkPropTypes } from './dropdownMenuLinkPropTypes';
import { IntlMessageShape } from './intlMessageShape';
import { LanguageSelectorProps } from './languageSelectorPropTypes';
import { LinkPropTypes } from './linkShape';
import { LookupOptionType } from './LookupFieldPropTypes';
import { Route } from './routePropTypes';
export type LookupOptionShape = AvailableValuesIdDisplayNameObject & {
    type: string;
};
export type DropdownMenuLinkShape = DropdownMenuLinkPropTypes & {
    /**
     * The link title
     */
    title?: Nullable<IntlMessageShape>;
};
export type ApplicationHeaderPropTypes = {
    /**
     * CSS class name for this component
     */
    className?: string;
    /**
     * Display a logo from source
     */
    logoSrc?: string;
    /**
     * The link path for the logo
     */
    logoUrl?: string;
    /**
     * The title for the logo
     */
    logoTitle?: IntlMessageShape;
    /**
     * Added as 'alt' to the logo image
     */
    logoAlt?: IntlMessageShape;
    /**
     * Display a search field. Callback for the search field value change.
     */
    onSearchValueChange?: Function;
    /**
     * Function for asynchronous data loading in the search field
     */
    onLoadValues?: Function;
    /**
     * Array of choice objects to display
     */
    searchAvailableValues?: LookupOptionShape[];
    /**
     * Array of option types variants in the search lookup field
     */
    searchOptionTypes?: LookupOptionType[];
    /**
     * Display the notification icon
     */
    showNotifications?: boolean;
    /**
     * Notification content to be rendered
     */
    notificationChildren?: React.ReactNode;
    /**
     * Display the avatar
     */
    showAvatar?: boolean;
    /**
     * Avatar content to be rendered
     */
    avatarChildren?: React.ReactNode;
    /**
     * Avatar props to be passed down if not using auth info (username, imageSource, title, subtitle)
     */
    avatarProps?: AvatarPropTypes;
    /**
     * Array of items to be displayed as common Avatar content
     */
    commonAvatarRoutes?: Array<DropdownMenuLinkShape>;
    /**
     * Search field placeholder
     */
    searchFieldPlaceholder?: IntlMessageShape;
    /**
     * Flag to show App Switcher when set to true
     */
    showAppSwitcher?: boolean;
    /**
     * Array of items to be displayed in the App Switcher menu
     */
    appSwitcherItems?: AppSwitcherItems;
    /**
     * Use Okta auth info
     */
    useAuthInfo?: boolean;
    /**
     * If true, show the Help dropdown
     */
    showHelp?: boolean;
    /**
     * The link path for the help page
     */
    helpUrl?: IntlMessageShape | LinkPropTypes;
    /**
     * Help popover items
     */
    helpPopoverItems?: React.ReactNode[];
    /**
     * Render custom help popover items
     */
    renderHelpPopoverItems?: () => ReactElement;
    /**
     * Map to resolve callbacks on avatar links
     */
    callbackMap?: Record<string, (...args: any[]) => void>;
    /**
     * Text displayed on the footer link in AppSwitcher
     */
    appSwitcherFooterText?: IntlMessageShape;
    /**
     * URL to which the footer link in the AppSwitcher leads
     */
    appSwitcherFooterUrl?: IntlMessageShape;
    /**
     * Callback which will be triggered when the footer link in the AppSwitcher is clicked
     */
    onAppSwitcherFooterClick?: (event: React.SyntheticEvent) => void;
    /**
     * Enables the search field in AppSwitcher, if the number of items equals or is above `appSwitcherCollapsibleGroupsThreshold` value
     */
    appSwitcherSearchEnabled?: boolean;
    /**
     * Number of items from which the groups in AppSwitcher are collapsible and the search field is displayed
     */
    appSwitcherCollapsibleGroupsThreshold?: number;
    /**
     * If true, the footer in the AppSwitcher is hidden
     */
    appSwitcherHideFooter?: boolean;
    /**
     * Routes to be rendered in the burger menu (for breakpoints lower than `desktop`)
     */
    burgerMenuRoutes?: Route[];
    /**
     * Flag to show Language Selector
     */
    showLanguageSelector?: boolean;
    /**
     * Props passed to Language Selector
     */
    languageSelectorProps?: LanguageSelectorProps;
    /**
     * Component to be rendered inside burger menu after navigation
     */
    renderBurgerMenuCustomItem?: JSXElementConstructor<Record<string, never>>;
    /**
     * Custom component to be rendered in the application header. It will be rendered on the left of actions menu.
     */
    renderCustomComponent?: JSXElementConstructor<Record<string, never>>;
    /**
     * Context switcher object
     */
    contextSwitcher?: Nullable<ContextSwitcherPropTypes>;
    /**
     * Callback to render custom ContextSwitcher instead of default one
     */
    renderContextSwitcher?: RenderContextSwitcher;
};
export declare const applicationHeaderPropTypes: WeakValidationMap<ApplicationHeaderPropTypes>;
