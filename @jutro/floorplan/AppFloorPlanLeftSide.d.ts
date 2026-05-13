import React from 'react';
import { ContextSwitcherPropTypes, RenderContextSwitcher, Route } from '@jutro/prop-types';
export declare const AppFloorPlanLeftSide: React.NamedExoticComponent<{
    /**
     * App routes to be shown in Left Side
     */
    sideRoutes?: Route[] | undefined;
    /**
     * Props passed to SideNavigation
     */
    leftSideProps?: {
        /**
         * Context switcher object
         */
        contextSwitcher?: Nullable<ContextSwitcherPropTypes> | undefined;
        /**
         * Callback to render custom ContextSwitcher instead of default one
         */
        renderContextSwitcher?: RenderContextSwitcher | undefined;
        className?: string | undefined;
        collapsible?: boolean | undefined;
        collapsed?: boolean | undefined;
    } | undefined;
}>;
