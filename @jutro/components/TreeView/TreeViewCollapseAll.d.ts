import React from 'react';
export type TreeViewCollapseAllProps = {
    allCollapsed: boolean;
    onClick: () => void;
    disabled?: boolean;
};
export declare const TreeViewCollapseAll: React.FC<TreeViewCollapseAllProps>;
