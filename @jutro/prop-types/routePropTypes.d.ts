import PropTypes from 'prop-types';
import type { ComponentType, ReactElement, WeakValidationMap } from 'react';
import { IntlMessageShape } from './intlMessageShape';
import { IntlToShape } from './toShape';
export type NavLinkPropTypes = {
    /**
     * Identifier for the nav link; should be unique per page
     */
    id?: string;
    /**
     * Label for the nav link
     */
    text?: IntlMessageShape;
    /**
     * Icon component or icon name, for instance SearchIcon or `gw-search` for the nav link
     * Note: icon name passed as a string is deprecated
     */
    icon?: ComponentType | ReactElement | string;
    /**
     * Additional className for the nav link
     */
    className?: string;
    /**
     * Additional className for the nav link active state
     */
    activeClassName?: string;
    /**
     * The notification value of the Badge
     */
    notifications?: number;
    /**
     * The React element to render the nav item
     */
    component?: ReactComponent;
};
export type Route = {
    /**
     * URL path of the route
     */
    path?: string;
    /**
     * If true, will only match if the path matches the location.pathname exactly
     */
    exact?: boolean;
    /**
     * If true, a path that has a trailing slash will only match a location.pathname with a trailing slash
     */
    strict?: boolean;
    /**
     * Match is case sensitive
     */
    sensitive?: boolean;
    /**
     * Path to which redirect when entering the current page
     */
    redirect?: string;
    /**
     * When true, redirecting will push a new entry onto the history instead of replacing the current one
     */
    push?: boolean;
    /**
     * The location to redirect to
     */
    to?: IntlToShape;
    /**
     * A pathname to redirect from
     */
    from?: string;
    /**
     * Identifier for the route
     */
    id?: string;
    /**
     * Component to be rendered as the destination page for this route
     */
    component?: ReactComponent;
    /**
     * Properties for the component to be rendered
     */
    componentProps?: Record<string, unknown>;
    /**
     * Title to be displayed for the route
     */
    title?: IntlMessageShape;
    /**
     * Defines whether the route should be shown in the navigation
     */
    showOnNavBar?: boolean;
    /**
     * Nav link properties
     */
    navLink?: NavLinkPropTypes;
    /**
     * Array of sub-routes
     */
    routes?: Route[];
    /**
     * An external path
     */
    href?: string;
};
export type RouteMatch = Pick<Route, 'path' | 'strict' | 'exact' | 'sensitive'>;
export type MatchPathProps = string | RouteMatch | Array<string | RouteMatch>;
/**
 * Default prop types for NavLink
 */
export declare const navLinkPropTypes: WeakValidationMap<NavLinkPropTypes>;
/**
 * Default PropTypes shape for routes
 */
export declare const routePropTypes: WeakValidationMap<Route>;
export declare const routeShape: PropTypes.Validator<NonNullable<PropTypes.InferProps<WeakValidationMap<Route>>>>;
export declare const routesShape: PropTypes.Requireable<NonNullable<PropTypes.InferProps<WeakValidationMap<Route>>>[]>;
