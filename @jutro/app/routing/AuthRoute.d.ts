import React from 'react';
import type { ComponentType } from 'react';
import type { RouteChildrenProps, RouteProps } from 'react-router-dom';
import { AuthError } from '@jutro/auth';
export type AuthErrorComponent = ComponentType<{
    error?: AuthError;
}>;
export type AuthRouteProps = {
    routerBasename: string;
    authErrorComponent: AuthErrorComponent;
    authComponent?: ComponentType;
    disableAuthErrorsHandling?: boolean;
} & Required<Pick<RouteProps, 'path'>> & {
    render: (props: {
        isAuthenticated?: boolean;
    } & RouteChildrenProps) => React.ReactNode;
};
export declare const AuthRoute: React.NamedExoticComponent<AuthRouteProps>;
