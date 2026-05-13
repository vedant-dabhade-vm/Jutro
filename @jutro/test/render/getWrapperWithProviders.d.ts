import React from 'react';
import type { Providers, RenderOptions } from './types';
export declare function getWrapperWithProviders(wrapper: RenderOptions['wrapper'], customProviders: Partial<Providers>): React.JSXElementConstructor<{
    children: React.ReactNode;
}> | undefined;
