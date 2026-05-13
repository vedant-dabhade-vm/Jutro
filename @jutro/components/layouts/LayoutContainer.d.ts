import React from 'react';
import PropTypes from 'prop-types';
import type { GridLayoutProps } from '@jutro/layout';
import type { LayoutComponentProps } from './Layouts.commons';
export type LayoutContainerProps = LayoutComponentProps & Pick<GridLayoutProps, 'columns'>;
export declare const LayoutContainer: React.FC<LayoutContainerProps>;
export declare const layoutComponentPropTypes: {
    /**
     * Unique identifier
     */
    id: PropTypes.Requireable<string>;
    /**
     * What should be rendered in the container
     */
    children: PropTypes.Validator<NonNullable<PropTypes.ReactNodeLike>>;
    /**
     * Gap between elements inside of the container
     */
    gap: React.Validator<"small" | "medium" | "large" | "none" | null | undefined> | undefined;
    /**
     * Set max width which can take container
     */
    maxWidth: PropTypes.Requireable<string>;
    /**
     * If title prop is provided it will be displayed at the top of the page
     */
    title: PropTypes.Requireable<string>;
    /**
     * If if true, content will be wrapped by Card component
     */
    useCard: PropTypes.Requireable<boolean>;
};
export declare const layoutComponentDefaultProps: Partial<LayoutContainerProps>;
