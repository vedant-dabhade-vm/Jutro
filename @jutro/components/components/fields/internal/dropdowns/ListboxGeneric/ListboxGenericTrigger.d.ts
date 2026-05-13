import React from 'react';
import { ChildrenProp } from '../types';
type ButtonRenderPropState = {
    open: boolean;
    disabled: boolean;
    value?: unknown;
};
type ListboxGenericTriggerProps = {
    children?: ChildrenProp<ButtonRenderPropState, React.ReactElement>;
};
export declare const ListboxGenericTrigger: (props: ListboxGenericTriggerProps) => React.ReactElement;
export {};
