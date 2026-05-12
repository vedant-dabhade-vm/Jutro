import React from 'react';
export type MetadataComponentType = React.ComponentType | string;
export type ComponentInfo = {
    component: MetadataComponentType;
    componentProps?: Record<string, unknown>;
};
export type ComponentMapType = Record<string, unknown>;
export type ResolveComponentType = (component: MetadataComponentType, datatype: string, componentMap: ComponentMapType, type: string, metadataPath?: string, componentProps?: Record<string, unknown>) => ComponentInfo | undefined;
