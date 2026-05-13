import React from 'react';
import PropTypes from 'prop-types';
declare const appFloorPlanLayoutPropTypes: {
    /**
     * The content of the right side panel
     */
    rightSide: PropTypes.Requireable<PropTypes.ReactNodeLike>;
    /**
     * Additional class names for the component
     */
    className: PropTypes.Requireable<string>;
    /**
     * The content of the footer
     */
    footer: PropTypes.Requireable<PropTypes.ReactNodeLike>;
    /**
     * The content of the header
     */
    header: PropTypes.Requireable<PropTypes.ReactNodeLike>;
    /**
     * The content of the subheader
     */
    subHeader: PropTypes.Requireable<PropTypes.ReactNodeLike>;
    /**
     * The content of the navigation
     */
    leftSide: PropTypes.Requireable<PropTypes.ReactNodeLike>;
    /**
     * Make content scrollable
     */
    scrollContent: PropTypes.Requireable<boolean>;
    /**
     * Layout type of main content. Options are 'canvas' | 'default' | 'center'
     */
    contentLayout: PropTypes.Requireable<string>;
    /**
     * Main content class name
     */
    contentClassName: PropTypes.Requireable<string>;
    /**
     * If true content is rendered within <section> html semantic element otherwise <main> is used.
     * Should be used when page contains multiple floorplans as only one element with 'main' role is recommended
     */
    contentAsSectionElement: PropTypes.Requireable<boolean>;
    children: PropTypes.Requireable<PropTypes.ReactNodeLike>;
};
export type AppFloorPlanLayoutProps = PropTypes.InferProps<typeof appFloorPlanLayoutPropTypes>;
declare const AppFloorPlanLayout: React.FC<AppFloorPlanLayoutProps>;
export default AppFloorPlanLayout;
