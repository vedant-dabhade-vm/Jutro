import React from 'react';
import type { CodeComponentMeta, PropType } from '@plasmicapp/react-web/lib/host';
export type { ComponentMeta, CodeComponentMeta, PropType, } from '@plasmicapp/react-web/lib/host';
export type EditorComponent<T> = React.ComponentType<T> | React.ExoticComponent<T>;
export type EditorComponentConfig<T> = {
    component: EditorComponent<T>;
    config: CodeComponentMeta<T> & {
        storybookId?: string;
    };
};
export type ObjectFields<P> = {
    [p: string]: PropType<P>;
};
