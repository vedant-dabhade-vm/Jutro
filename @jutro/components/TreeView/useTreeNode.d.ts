/// <reference types="react" />
import type { TreeNodeProps } from './types';
export declare const useTreeNode: (nodeId: string, nodeLabel: TreeNodeProps['label'], disabled: boolean) => {
    translatedLabel: string;
    expanded: boolean;
    visible: boolean;
    path: string[];
    toggle: () => void;
    labelMatches: {
        start: number;
        end: number;
    }[] | undefined;
    activeNodeId: string;
    tabIndex: number;
    isActiveNode: boolean;
    onClick?: ((args: import("./types").ClickCallbackPayload) => void) | undefined;
    defaultParentIcon?: import("../internal").IconType | undefined;
    defaultEndIcon?: import("../internal").IconType | undefined;
    defaultIcon?: import("react").ComponentType<{}> | import("react").ReactElement<any, string | import("react").JSXElementConstructor<any>> | undefined;
    defaultExpandIcon?: import("react").JSXElementConstructor<{
        'data-nodeid': string;
        expanded: boolean;
        isEndNode: boolean;
    }> | undefined;
    defaultRenderIcon?: import("react").JSXElementConstructor<{
        icon?: string | undefined;
        nodeId: string;
    }> | undefined;
    defaultRenderExpandIcon?: import("react").JSXElementConstructor<{
        nodeId: string;
        expanded: boolean;
        isEndNode: boolean;
    }> | undefined;
    defaultRenderChildren?: import("react").JSXElementConstructor<{
        nodeId: string;
        children: import("react").ReactNode;
        expanded: boolean;
    }> | undefined;
    defaultRenderHeader?: import("react").JSXElementConstructor<{
        id: string;
        nodeId: string;
        label: string;
        labelMatches?: {
            start: number;
            end: number;
        }[] | undefined;
    } & Pick<import("./types").TreeNodeData, "icon" | "hideIcon"> & Required<Pick<import("./types").TreeNodeData, "renderIcon">>> | undefined;
    setActiveNodeId: (id: string) => void;
    selectedNodeId: string;
    setSelectedNodeId: (id: string) => void;
};
