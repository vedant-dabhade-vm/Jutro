/// <reference types="react" />
import { ClickCallbackPayload, MatchedPartsCallback } from './types';
import type { TreeNodeProps } from './types';
export type TreeViewContextProps = {
    registerNode: (id: string, label: string, path: string[], disabled: boolean) => void;
    unregisterNode: (id: string) => void;
    toggleNode: (id: string) => void;
    isNodeExpanded: (id: string) => boolean;
    isNodeVisible: (id: string, path: string[]) => boolean;
    isFirstNode: (id: string) => boolean;
    onClick?: (args: ClickCallbackPayload) => void;
    /**
     * Callback that takes node id and returns array of indices of label parts
     * matched to the filter currently applied to the tree.
     */
    getMatchedLabelParts: MatchedPartsCallback;
    defaultParentIcon?: TreeNodeProps['icon'];
    defaultEndIcon?: TreeNodeProps['icon'];
    defaultIcon?: Exclude<TreeNodeProps['icon'], string>;
    defaultExpandIcon?: TreeNodeProps['expandIcon'];
    defaultRenderIcon?: TreeNodeProps['renderIcon'];
    defaultRenderExpandIcon?: TreeNodeProps['renderExpandIcon'];
    defaultRenderChildren?: TreeNodeProps['renderChildren'];
    defaultRenderHeader?: TreeNodeProps['renderHeader'];
    activeNodeId: string;
    setActiveNodeId: (id: string) => void;
    selectedNodeId: string;
    setSelectedNodeId: (id: string) => void;
} | undefined;
export declare const TreeViewContext: import("react").Context<TreeViewContextProps>;
