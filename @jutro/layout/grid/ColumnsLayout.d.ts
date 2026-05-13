import React from 'react';
import type { BreakpointConsumerProps } from '../breakpoint/breakpoint.utils';
import { ColumnsRearrangeFunction } from './columnsRearrangeFunctions';
import type { GridLayoutBaseProps, GridLayoutProps } from './GridLayout';
export declare const columnsLayoutVariants: string[];
type ColumnsLayoutBaseProps = Omit<GridLayoutBaseProps, 'children'> & {
    /**
     * Each child is a separate column. Accepts only `GridLayout` components as children.
     */
    children: React.ReactElement<GridLayoutProps> | React.ReactElement<GridLayoutProps>[];
    /**
     * Grid's columns width/ratio configuration.
     * The columns length for desktop have to be equal to number of children (columns).
     * If not provided, it will be inferred as the number of children with a width of one fraction for each column.
     */
    columns?: Array<string | number>;
    /**
     * Callback to rearrange children (columns) that will be invoked on the breakpoint change.
     * It is invoked with the arguments of an array of the children and breakpoint columns' length, `(children, columnsLength) => newChildren`.
     * When provided, it overrides the `variant` prop.
     */
    onColumnsRearrange?: ColumnsRearrangeFunction;
    /**
     * Specifies how the columns will be stacked or merged on the breakpoint.
     * Ignored if `onColumnsRearrange` provided
     */
    variant?: string;
};
export type ColumnsLayoutProps = BreakpointConsumerProps<ColumnsLayoutBaseProps>;
/**
 * Renders number of independent columns and manages its order for different breakpoints.
 * Extends GridLayout component.
 * By default for desktop, it divides columns to have equal width (e.g 3 columns => [1, 1, 1]),
 * for tablet and mobile renders single column grid.
 */
export declare const ColumnsLayout: React.FC<ColumnsLayoutProps>;
export {};
