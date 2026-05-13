import React, { ComponentType } from 'react';
import type { BrowserRouterProps, MemoryRouterProps, RouterProps } from 'react-router-dom';
import type { ModalNextEmitterType } from '@jutro/components';
import type { RouteTrackerProps } from '@jutro/router/internal';
export type RoutingContentProps = {
    routerComponent?: ComponentType<BrowserRouterProps> | ComponentType<MemoryRouterProps>;
    routerHistory?: RouterProps['history'];
    routerBasename?: string;
    modalEmitter: ModalNextEmitterType;
    trackingCallback?: RouteTrackerProps['track'];
    children: React.ReactNode;
};
export type GetUserConfirmation = (message: string, callback: (arg: boolean) => void) => void;
