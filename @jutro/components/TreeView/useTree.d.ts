import React from 'react';
import { TreeState } from './treeReducer';
import { FilterCallback } from './types';
type Options = {
    getInitialState: () => TreeState;
    filterCallback: FilterCallback;
};
export declare const useTree: ({ getInitialState, filterCallback, }: Options) => {
    state: TreeState;
    toggleNode: (id: string) => void;
    toggleAllNodes: () => void;
    registerNode: (id: string, label: string, path: string[], disabled: boolean) => void;
    unregisterNode: (id: string) => void;
    onFilterChange: (query: string) => void;
    isNodeExpanded: (id: string) => boolean;
    isFirstNode: (id: string) => boolean;
    handleOnKeyDown: (event: React.KeyboardEvent) => void;
    setActiveNodeId: (id: string) => void;
    setSelectedNodeId: (id: string) => void;
    isNodeVisible: (id: string, path: string[]) => boolean;
    getMatchedLabelParts: (nodeId: string) => {
        start: number;
        end: number;
    }[] | undefined;
    allCollapsed: boolean;
};
export {};
