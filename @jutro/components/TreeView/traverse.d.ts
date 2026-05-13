import type { MatchedNodes, Node } from './types';
export declare function first(nodeMap: Node[]): Node;
export declare function find(nodeMap: Node[], id: string): Node | undefined;
export declare function findParent(nodeMap: Node[], id: string): Node | undefined;
export declare function findChildren(nodeMap: Node[], id: string): Node[];
export declare function getVisibleNodes({ nodeMap, expandedNodes, matchedNodes, filterQuery, }: {
    nodeMap: Node[];
    expandedNodes: string[];
    matchedNodes: MatchedNodes;
    filterQuery?: string;
}): Node[];
export declare function getEnabledNodes(nodeMap: Node[]): Node[];
export declare function next({ nodeMap, activeNodeId, expandedNodes, matchedNodes, filterQuery, }: {
    nodeMap: Node[];
    activeNodeId: string;
    expandedNodes: string[];
    matchedNodes: MatchedNodes;
    filterQuery?: string;
}): Node;
export declare function prev({ nodeMap, activeNodeId, expandedNodes, matchedNodes, filterQuery, }: {
    nodeMap: Node[];
    activeNodeId: string;
    expandedNodes: string[];
    matchedNodes: MatchedNodes;
    filterQuery?: string;
}): Node;
