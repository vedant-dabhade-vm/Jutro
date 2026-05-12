import { ReactElement } from 'react';
import { render as renderRTL } from '@testing-library/react';
import type { RenderOptions } from './types';
/**
 * RTL's render wrapper with basic Jutro providers
 */
export declare function render(node: ReactElement, options?: RenderOptions): ReturnType<typeof renderRTL>;
