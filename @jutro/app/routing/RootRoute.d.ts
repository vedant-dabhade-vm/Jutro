import React from 'react';
import type { RouteProps } from 'react-router-dom';
import type { AuthRouteProps } from './AuthRoute';
export type RootRouteProps = ({
    authEnabled: true;
    routerBasename: string;
} & AuthRouteProps) | ({
    authEnabled: never | false;
    routerBasename: string;
} & Required<Pick<RouteProps, 'path' | 'render'>>);
export declare const RootRoute: React.NamedExoticComponent<RootRouteProps>;
