import React, { type HTMLAttributes } from 'react';
export type ToolsSidePanelProps = {
    /**
     * Elements to be rendered inside the ToolsSidePanel.
     */
    children: React.ReactNode;
    /**
     * If true, the collapse button is not rendered.
     * If false ToolsSidePanel renders the collapse button.
     * @default false
     */
    hideCollapseButton?: boolean;
    /**
     * If true, ToolsSidePanel is collapsed.
     * If false, it's open.
     * @default false
     */
    collapsed?: boolean;
    /**
     * Callback invoked when the collapse button is clicked.
     */
    onCollapsedChange?: (collapsed: boolean) => void;
} & HTMLAttributes<HTMLElement>;
export type ToolsSidePanelContentProps = {
    /**
     * Elements to be rendered inside the ToolsSidePanelContent.
     */
    children: React.ReactNode;
} & HTMLAttributes<HTMLElement>;
export type ToolsSidePanelBarProps = {
    /**
     * Elements to be rendered inside the ToolsSidePanelBar.
     */
    children: React.ReactNode;
} & HTMLAttributes<HTMLElement>;
