import React from 'react';
import { ToolsSidePanelProps } from './types';
type ToolsSidePanelContextValue = {
    collapsed: boolean;
    onCollapsedChange?: (collapsed: boolean) => void;
    hideCollapseButton?: boolean;
};
type ToolsSidePanelProviderProps = Required<Pick<ToolsSidePanelProps, 'collapsed'>> & Pick<ToolsSidePanelProps, 'hideCollapseButton' | 'onCollapsedChange'> & {
    children: React.ReactNode;
};
export declare const ToolsSidePanelProvider: React.FC<ToolsSidePanelProviderProps>;
export declare const useToolsSidePanel: () => ToolsSidePanelContextValue;
export {};
