import React from 'react';
import { ComponentMapType, ResolveComponentType } from '../types';
export type ComponentMapContextType = ResolveComponentType;
export declare const ComponentMapContext: React.Context<ResolveComponentType>;
export declare const extendResolver: (componentMapExtensions: ComponentMapType, resolveComponent: ResolveComponentType) => ResolveComponentType;
export type ComponentMapProviderPropTypes = {
    componentMapExtensions?: ComponentMapType | null;
    resolveComponent?: ResolveComponentType;
    children?: React.ReactNode;
};
export declare const ComponentMapProvider: React.FC<ComponentMapProviderPropTypes>;
