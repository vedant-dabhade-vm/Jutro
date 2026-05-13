import React from 'react';
import { DeviceType } from '../types';
export declare const BreakpointTrackerContext: React.Context<DeviceType>;
export declare function withBreakpoint(ComponentToWrap: React.ComponentType): React.ComponentType;
export declare function renderWithBreakpoint(render: (breakpoint: DeviceType) => React.ReactNode): React.ReactNode;
