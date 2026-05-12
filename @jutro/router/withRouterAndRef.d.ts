import React from 'react';
import type { RouteComponentProps } from 'react-router-dom';
export declare const withRouterAndRef: <Props extends RouteComponentProps<{}, import("react-router").StaticContext, unknown>>(Wrapped: React.ComponentType<Props>, { refPropName, displayName, }: {
    refPropName: string;
    displayName?: string | undefined;
}) => React.ComponentType;
