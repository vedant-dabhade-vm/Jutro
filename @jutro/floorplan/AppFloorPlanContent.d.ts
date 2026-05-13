import React from 'react';
import { MatchPathProps, Route } from '@jutro/prop-types';
export declare const AppFloorPlanContent: React.NamedExoticComponent<{
    /**
     * App routes to be shown in Sub Header
     */
    routes?: Route[] | undefined;
    /**
     * App routes to be shown in Left Side
     */
    sideRoutes?: Route[] | undefined;
    /**
     * routes to be excluded from automatic scroll to top on location change
     */
    excludeScrollToTopRoutes?: MatchPathProps | undefined;
}>;
