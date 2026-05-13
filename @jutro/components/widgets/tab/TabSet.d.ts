import React from 'react';
export type TabSetProps = {
    /**
     * Component unique identifier
     *
     * @deprecated since v10.2.0 Please do not use id prop. It will be removed in the future
     */
    id?: string;
    /**
     * The 'tabId' of the active tab; used in conjunction with `onTabChange`
     */
    activeTab?: string;
    /**
     * The callback to call when the tab is changed; if provided, `activeTab` must also be provided
     */
    onTabChange?: (tab?: string) => unknown;
    /**
     * Optional class name to apply to this component
     */
    className?: string;
    /**
     * A set of `<Tab>` children for this component
     */
    children: React.ReactElement | React.ReactElement[];
    /**
     * If `true`, displays a frame surrounding `TabSet`
     *
     * @deprecated since v10.2.0 Please do not use showFrame prop. It will be removed in the future
     */
    showFrame?: boolean;
    /**
     * Which tab is active by default
     */
    defaultActiveTab?: string;
    /**
     * An optional label describing the purpose of the tab list
     */
    label?: string;
};
/**
 * Renders a container for a set of `Tab` components.  Extracts the `heading`
 * prop from each of its `Tab` children and uses them to render the tab navigation bar.
 */
export declare const TabSet: React.FC<TabSetProps>;
