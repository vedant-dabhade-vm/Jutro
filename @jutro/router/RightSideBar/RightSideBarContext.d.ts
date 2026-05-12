import React from 'react';
export declare const RightSideBarContext: React.Context<Partial<RightSideBarContextProps>>;
export type SideId = number | string;
export type CollapseStateProps = {
    isCollapsed: boolean;
    setIsCollapsed: (isCollapsed: boolean) => void;
};
export type SidesStateProps = {
    activeSide: SideId;
    setActiveSide: (activeSide: SideId) => void;
};
export type RightSideBarContextProps = {
    collapse: CollapseStateProps;
    sides: SidesStateProps;
};
