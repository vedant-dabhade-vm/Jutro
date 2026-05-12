import React from 'react';
import type { RouteChildrenProps, RouteProps } from 'react-router-dom';
import type { AuthContextValue } from '@jutro/auth';
export type SecureRouteProps = Omit<RouteProps, 'render' | 'component'> & {
    /**
     * Functions called when rendering route. Takes precedence over component and render
     * ({ auth: Auth, ...routeProps }) => React.ReactNode
     */
    children?: React.FC<RouteChildrenProps & {
        auth: AuthContextValue;
    }>;
    /**
     * Component to be render when authenticated. Takes precedence over render
     */
    component?: React.ComponentType<RouteChildrenProps>;
    /**
     * Functions called when rendering route
     * ({ auth: Auth, ...routeProps }) => React.ReactNode
     */
    render?: (props: RouteChildrenProps & {
        auth: AuthContextValue;
    }) => React.ReactNode;
};
/**
 * Route which requires authentication
 */
export declare const SecureRoute: React.FC<SecureRouteProps>;
