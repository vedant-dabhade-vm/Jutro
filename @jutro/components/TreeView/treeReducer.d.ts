import { FilterCallback, MatchedNodes, Node } from './types';
export declare enum ACTIONS {
    TOGGLE = 0,
    TOGGLE_ALL = 1,
    REGISTER = 2,
    UNREGISTER = 3,
    FILTER_CHANGE = 4,
    KEY_DOWN = 5,
    CHANGE_ACTIVE_NODE = 6,
    CHANGE_SELECTED_NODE = 7
}
export type TreeState = {
    nodeMap: Array<Node>;
    activeNodeId: string;
    selectedNodeId: string;
    expandedNodes: Array<string>;
    expandedNodesSnapshot: Array<string>;
    matchedNodes: MatchedNodes;
    filterQuery?: string;
};
type TreeAction = {
    type: ACTIONS.REGISTER;
    payload: {
        newNode: Node;
    };
} | {
    type: ACTIONS.UNREGISTER;
    payload: {
        id: string;
    };
} | {
    type: ACTIONS.TOGGLE | ACTIONS.CHANGE_ACTIVE_NODE | ACTIONS.CHANGE_SELECTED_NODE;
    payload: {
        id: string;
    };
} | {
    type: ACTIONS.FILTER_CHANGE;
    payload: {
        query: string;
        filterCallback: FilterCallback;
    };
} | {
    type: ACTIONS.KEY_DOWN;
    payload: {
        key: string;
    };
} | {
    type: ACTIONS.TOGGLE_ALL;
};
export declare const treeReducer: (state: TreeState, action: TreeAction) => TreeState;
export {};
