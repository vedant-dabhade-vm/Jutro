import type { ReactElement } from 'react';
import { render as renderRTL, within } from '@testing-library/react';
import type { RenderOptions } from './types';
/**
 * RTL's render wrapper with basic Jutro providers and SSR check
 */
export declare function renderWithSSR(node: ReactElement, options?: Omit<RenderOptions, 'hydrate' | 'container'>): {
    html: string;
    screen: ReturnType<typeof within>;
} & ReturnType<typeof renderRTL>;
