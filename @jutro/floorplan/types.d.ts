import { ReactNode } from 'react';
import { ApplicationHeaderPropTypes, ContextSwitcherPropTypes, MatchPathProps, RenderContextSwitcher, Route, SideContentShape } from '@jutro/prop-types';
export type RenderHeaderProps = {
    /**
     * Visible routes (routes with property `showOnNavBar` not equal/set to `false`)
     */
    navigationRoutes: Route[];
    /**
     * Header properties
     */
    header: ApplicationHeaderPropTypes;
    /**
     * Sub header properties
     */
    subHeader?: SubHeaderProps;
};
export type SubHeaderProps = {
    className?: string;
    contextSwitcher?: ContextSwitcherPropTypes;
    /**
     * Custom component or function to render custom component, placed right after navigation menu bar
     */
    renderCustomComponent?: ApplicationHeaderPropTypes['renderBurgerMenuCustomItem'];
    /**
     * Callback to render custom ContextSwitcher instead of default one
     */
    renderContextSwitcher?: RenderContextSwitcher;
};
export type FloorplanHeaderProps = Omit<ApplicationHeaderPropTypes, 'helpPopoverItems'> & {
    renderHelpPopoverItems?: () => ReactNode;
};
export type RenderHeader = (props: RenderHeaderProps) => ReactNode;
export type UnknownFunction = (...args: any[]) => unknown;
export type FloorPlan = {
    children?: React.ReactNode;
    /**
     * Show/hide Header
     */
    showHeader?: boolean;
    /**
     * Defines whether the sub navigation is shown or not
     */
    showSubHeader?: boolean;
    /**
     * Show/hide footer
     */
    showFooter?: boolean;
    /**
     * Show/hide left navigation
     */
    showLeftSide?: boolean;
    /**
     * Show/hide right panel
     */
    showRightSide?: boolean;
    /**
     * App routes to be shown in Sub Header
     */
    routes?: Route[];
    /**
     * App routes to be shown in Left Side
     */
    sideRoutes?: Route[];
    /**
     * Render custom header
     */
    renderHeader?: RenderHeader;
    /**
     * Properties for Application Header component
     */
    header?: FloorplanHeaderProps;
    /**
     * Sub header config
     */
    subHeader?: SubHeaderProps;
    /**
     * Right panel config
     */
    rightSide?: {
        isInitiallyCollapsed?: boolean;
        collapsible?: boolean;
        sides?: SideContentShape[];
        shouldFocusAfterRender?: boolean;
    };
    /**
     * Render custom footer
     */
    renderFooter?: ({ className }: {
        className: string;
    }) => ReactNode;
    /**
     * Make content scrollable
     */
    scrollContent?: boolean;
    /**
     * Additional class names for component.
     */
    className?: string;
    /**
     * Additional class name for main component.
     */
    contentClassName?: string;
    /**
     * Layout type of main content. Options are 'canvas' | 'default' | 'center'
     */
    contentLayout?: 'canvas' | 'default' | 'center';
    /**
     * Props passed to SideNavigation
     */
    leftSide?: {
        /**
         * Context switcher object
         */
        contextSwitcher?: Nullable<ContextSwitcherPropTypes>;
        /**
         * Callback to render custom ContextSwitcher instead of default one
         */
        renderContextSwitcher?: RenderContextSwitcher;
        className?: string;
        collapsible?: boolean;
        collapsed?: boolean;
    };
    /**
     * routes to be excluded from automatic scroll to top on location change
     */
    excludeScrollToTopRoutes?: MatchPathProps;
    /**
     * Remove padding of page content
     */
    noContentPadding?: boolean;
    /**
     * If true content is rendered within <section> html semantic element otherwise <main> is used.
     * Should be used when page contains nested floorplans as only one element with 'main' role is recommended
     */
    contentAsSectionElement?: boolean;
};
export type FloorPlanOverride = FloorPlan & {
    /**
     * The props to match against the current location. If match, the configuration override will be applied
     */
    matches: MatchPathProps;
};
export type FloorPlans = Array<FloorPlan | FloorPlanOverride>;
export type AppFloorPlanProps = {
    floorPlans?: FloorPlans;
};
