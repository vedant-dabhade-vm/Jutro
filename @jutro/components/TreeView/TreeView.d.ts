import React, { JSXElementConstructor } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import type { BreakpointConsumerProps } from '@jutro/layout';
import { TreeViewCollapseAllProps } from './TreeViewCollapseAll';
import type { TreeViewFilterProps } from './TreeViewFilter';
import type { ClickCallbackPayload, FilterCallback, TreeNodeData, TreeNodeProps, TreeNodesData } from './types';
export type TreeViewProps = BreakpointConsumerProps<ComponentProps<'ul'> & {
    /**
     * Tree view configuration object. Either nodes or children is required.
     */
    nodes?: TreeNodesData;
    /**
     * Tree view configuration node. Either nodes or children is required.
     */
    children?: ReactNode;
    /**
     * Is filter input visible
     */
    showFilter?: boolean;
    /**
     * Custom filter component
     */
    renderFilter?: (onChange: TreeViewFilterProps['onChange']) => ReactNode;
    /**
     * Props passed to filter input
     */
    filterProps?: TreeViewFilterProps;
    /**
     * Custom comparison function, which takes translated label value as first argument and filtering query as second.
     * It should return null if value is not matched to query, otherwise it should return array of
     * matching parts indices.
     * For example if [{ start: 2, end: 4 }, { start: 7, end: 9 }] is returned it means that substrings
     * from 3rd to 4th character and from 8th to 9th character are matched to the query.
     */
    filterCallback?: FilterCallback;
    /**
     * If true, expand all/collapse all button is not visible
     */
    hideCollapseAll?: boolean;
    /**
     * Custom expand all/collapse all button.
     * onClick callback will expand all nodes if allCollapsed flag is true and collapse all nodes otherwise
     * by default, button is disabled when filtering is active (disabled flag is set to true then)
     */
    renderCollapseAll?: JSXElementConstructor<TreeViewCollapseAllProps>;
    /**
     * Default callback for click events on nodes
     */
    onClick?: (args: ClickCallbackPayload) => void;
    /**
     * Default TreeNode's icon to be rendered when node is a parent - has children
     * Icon component or icon name, for instance SearchIcon or `gw-search`
     * Note: icon name passed as a string is deprecated
     */
    defaultParentIcon?: TreeNodeProps['icon'];
    /**
     * Default TreeNode's icon to be rendered when node is an end node - has no children
     * Icon component or icon name, for instance SearchIcon or `gw-search`
     * Note: icon name passed as a string is deprecated
     */
    defaultEndIcon?: TreeNodeProps['icon'];
    /**
     * Default TreeNode's icon component
     */
    defaultIcon?: Exclude<TreeNodeProps['icon'], string>;
    /**
     * Default TreeNode's expand icon component
     */
    defaultExpandIcon?: TreeNodeProps['expandIcon'];
    /**
     * Default TreeNode's icon render function or component
     * @deprecated since 10.9.0, please use `defaultIcon` prop instead
     */
    defaultRenderIcon?: TreeNodeProps['renderIcon'];
    /**
     * Default TreeNode's expand icon render function or component
     * @deprecated since 10.9.0, please use `defaultExpandIcon` prop instead
     */
    defaultRenderExpandIcon?: TreeNodeProps['renderExpandIcon'];
    /**
     * Default TreeNode's children render function
     */
    defaultRenderChildren?: TreeNodeProps['renderChildren'];
    /**
     * Default TreeNode's header render function or component
     */
    defaultRenderHeader?: TreeNodeProps['renderHeader'];
    /**
     * Additional classname to style tree view
     */
    className?: string;
    /**
     * Node's nodes render function. Used only when using nodes config.
     */
    renderNodes?: TreeNodeData['renderNodes'];
    /**
     * Component or function to render custom 'No results' element
     */
    renderNoResults?: JSXElementConstructor<Record<string, never>>;
}>;
/**
 */
export declare const TreeView: React.FC<TreeViewProps>;
