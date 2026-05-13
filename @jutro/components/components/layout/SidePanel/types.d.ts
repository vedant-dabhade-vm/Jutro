import React, { type HTMLAttributes } from 'react';
export type SidePanelProps = {
    /**
     * Elements to be rendered inside the SidePanel.
     */
    children: React.ReactNode;
    /**
     * If true, the collapse button is not rendered.
     * If false SidePanel renders the collapse button.
     * @default false
     */
    hideCollapseButton?: boolean;
    /**
     * If true, SidePanel is collapsed.
     * If false, it's open.
     */
    collapsed?: boolean;
    /**
     * Callback invoked when the collapse button is clicked.
     */
    onCollapsedChange?: (collapsed: boolean) => void;
} & HTMLAttributes<HTMLElement>;
