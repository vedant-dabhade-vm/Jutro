import React from 'react';
import { SideContentShape } from '@jutro/prop-types';
export declare const AppFloorPlanRightSide: React.NamedExoticComponent<{
    /**
     * Right panel config
     */
    rightSideProps?: {
        isInitiallyCollapsed?: boolean | undefined;
        collapsible?: boolean | undefined;
        sides?: SideContentShape[] | undefined;
        shouldFocusAfterRender?: boolean | undefined;
    } | undefined;
    isLowerThanDesktop: boolean;
}>;
