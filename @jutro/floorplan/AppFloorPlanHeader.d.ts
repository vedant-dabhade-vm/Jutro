import React from 'react';
import { ContextSwitcherPropTypes, RenderContextSwitcher, Route } from '@jutro/prop-types';
import { FloorplanHeaderProps, RenderHeader, SubHeaderProps } from './types';
type AppFloorPlanHeaderInternalPropTypes = {
    /**
     * Properties for Application Header component
     */
    headerProps?: FloorplanHeaderProps;
    /**
     * Render custom header
     */
    renderHeader?: RenderHeader;
    /**
     * Sub header properties
     */
    subHeaderProps?: SubHeaderProps;
    /**
     * Array of header's visible routes
     */
    visibleRoutes: Route[];
    /**
     * Array of left side's visible routes
     */
    visibleLeftSideRoutes: Route[];
    /**
     * Context switcher object
     */
    contextSwitcher?: Nullable<ContextSwitcherPropTypes>;
    /**
     * Callback to render custom ContextSwitcher instead of default one
     */
    renderContextSwitcher?: RenderContextSwitcher;
};
export declare const AppFloorPlanHeader: React.NamedExoticComponent<AppFloorPlanHeaderInternalPropTypes>;
export {};
