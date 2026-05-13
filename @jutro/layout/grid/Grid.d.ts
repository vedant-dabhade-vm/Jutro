import React from 'react';
import { GAP_VALUES } from './types';
import type { GridProps } from './types';
export declare const gaps: Record<(typeof GAP_VALUES)[number], string>;
/**
 * Renders a CSS grid. For each grid item, place its children in a Jutro `GridItem`.
 */
export declare const Grid: React.FC<GridProps>;
export declare const gridPropTypes: React.WeakValidationMap<GridProps>;
