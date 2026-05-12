import type { ComponentProps, JSXElementConstructor, ReactNode } from 'react';
import type { IntlMessageShape } from '@jutro/prop-types';
import { IconType } from '../internal/Icon/IconAdapter';
import type { IconProps } from '../widgets/Icon/Icon_DEPRECATED';
export type TreeNodeData = {
    /**
     * Unique node identifier
     */
    id: string;
    /**
     * Node label
     */
    label: IntlMessageShape;
    /**
     * Node's icon component or icon name, for instance SearchIcon or `gw-search`
     * Note: icon name passed as a string is deprecated
     */
    icon?: IconType;
    /**
     * Node's expand icon component
     */
    expandIcon?: JSXElementConstructor<{
        'data-nodeid': TreeNodeData['id'];
        expanded: boolean;
        isEndNode: boolean;
    }>;
    /**
     * Hide icon if true. Icon is hidden by default if icon not provided
     */
    hideIcon?: boolean;
    /**
     * Node's header icon render function or component. Passed to renderHeader
     * @deprecated since 10.9.0, please use `icon` prop instead
     */
    renderIcon?: JSXElementConstructor<{
        icon?: IconProps['icon'];
        nodeId: TreeNodeData['id'];
    }>;
    /**
     * Node's expand icon render function or component
     * @deprecated since 10.9.0, please use `expandIcon` prop instead
     */
    renderExpandIcon?: JSXElementConstructor<{
        nodeId: TreeNodeData['id'];
        expanded: boolean;
        isEndNode: boolean;
    }>;
    /**
     * Node's nodes render function or component. Used only when using nodes config.
     */
    renderNodes?: JSXElementConstructor<{
        nodeId: TreeNodeData['id'];
        nodes: TreeNodeData[];
    }>;
    /**
     * TreeNode's children render function or component
     */
    renderChildren?: JSXElementConstructor<{
        nodeId: TreeNodeData['id'];
        children: ReactNode;
        expanded: boolean;
    }>;
    /**
     * TreeNode's header render function or component
     */
    renderHeader?: JSXElementConstructor<{
        /**
         * An HTMLElement id. Used for aria-labelledby attribute
         */
        id: string;
        /**
         * Current node's id
         */
        nodeId: TreeNodeData['id'];
        /**
         * Translated header label
         */
        label: string;
        /**
         * Array of matching parts indices to highlight
         */
        labelMatches?: Array<{
            start: number;
            end: number;
        }>;
    } & Pick<TreeNodeData, 'icon' | 'hideIcon'> & Required<Pick<TreeNodeData, 'renderIcon'>>>;
    /**
     * Child nodes rendered under current node
     */
    nodes?: TreeNodesData;
    /**
     * Node click handler
     */
    onClick?: (args: ClickCallbackPayload) => void;
    /**
     * Additional styles for whole node
     */
    className?: string;
    /**
     * Additional styles for node header with icon and arrow
     */
    nodeHeaderClassName?: string;
    /**
     * Mark node as disabled
     */
    disabled?: boolean;
};
export type TreeNodeHeader = Exclude<TreeNodeData['renderHeader'], undefined>;
export type TreeNodeHeaderProps = ComponentProps<TreeNodeHeader>;
export type ClickCallbackPayload = {
    id: string;
    hasNodes: boolean;
    expanded?: boolean;
};
export type TreeNodesData = TreeNodeData[];
export type TreeNodeProps = Omit<ComponentProps<'li'>, 'onClick'> & Omit<TreeNodeData, 'nodes' | 'renderNodes'>;
export type FilterCallback = (value: string, query: string) => Array<{
    start: number;
    end: number;
}> | undefined;
export type MatchedPartsCallback = (value: string) => ReturnType<FilterCallback>;
export type Node = {
    id: string;
    label: string;
    path: Array<string>;
    disabled?: boolean;
};
export type MatchedNode = Node & {
    matches: Array<{
        start: number;
        end: number;
    }>;
};
export type MatchedNodes = Array<MatchedNode>;
