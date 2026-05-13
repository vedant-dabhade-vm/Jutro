import PropTypes from 'prop-types';
import type { WeakValidationMap } from 'react';
import type { GridLayoutProps } from '@jutro/layout';
export type LayoutSizes = 'default' | 'expanded' | 'narrow';
export type LayoutComponentProps = Pick<GridLayoutProps, 'gap' | 'children'> & {
    /**
     * Unique identifier
     */
    id?: string;
    /**
     * Set max width which can take container
     */
    maxWidth?: LayoutSizes | string;
    /**
     * If title prop is provided it will be displayed at the top of the page
     */
    title?: string;
    /**
     * If if true, content will be wrapped by Card component
     */
    useCard?: boolean;
};
export type LayoutShape = {
    /**
     * repeat columns: 'auto-fit' or 'auto-fill' or number
     */
    repeat?: 'auto-fit' | 'auto-fill' | number | string;
    /**
     * gap between rows and columns: 'none', 'small', 'medium', 'large'
     */
    gap?: 'none' | 'small' | 'medium' | 'large';
    /**
     * define explicit columns
     */
    columns?: Array<string | number>;
    /**
     * specifies how many columns an element should span across
     */
    colSpan?: number | string;
    /**
     * define column to start
     */
    colStart?: number | string;
};
export declare const layoutShape: PropTypes.Requireable<PropTypes.InferProps<WeakValidationMap<LayoutShape>>>;
export declare const layoutSizes: Record<LayoutSizes, string>;
