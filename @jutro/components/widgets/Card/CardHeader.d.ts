import React, { ReactElement, ReactNode } from 'react';
import PropTypes from 'prop-types';
import { IntlMessageShape, NestedTooltipShape } from '@jutro/prop-types';
export declare const cardHeaderAlignment: readonly ["center", "left", "right"];
export type CardHeaderAlignment = (typeof cardHeaderAlignment)[number];
type CardHeaderProps = {
    /**
     * Additional styles to be applied to CardHeader
     */
    headerClassName?: string;
    /**
     * The header title to be displayed in the Card
     */
    title?: IntlMessageShape;
    /**
     * Subtitle of the Card
     */
    subTitle?: IntlMessageShape;
    /**
     * Alignment of the header
     */
    headerAlignment?: CardHeaderAlignment;
    /**
     * Card header tooltip
     */
    tooltip?: NestedTooltipShape & Required<Pick<NestedTooltipShape, 'id'>>;
    /**
     * Callback to render a header to be displayed in the Card
     */
    renderHeader?: (title?: IntlMessageShape) => ReactNode;
};
export declare const CardHeader: {
    ({ headerClassName, tooltip, renderHeader, headerAlignment, title, subTitle, }: CardHeaderProps): ReactElement | null;
    propTypes: {
        /**
         * Additional styles to be applied to CardHeader
         */
        headerClassName: PropTypes.Requireable<string>;
        /**
         * The header title to be displayed in the Card
         */
        title: PropTypes.Requireable<IntlMessageShape>;
        /**
         * Subtitle of the Card
         */
        subTitle: PropTypes.Requireable<IntlMessageShape>;
        /**
         * Alignment of the header
         */
        headerAlignment: PropTypes.Requireable<"center" | "left" | "right">;
        /**
         * Card header tooltip
         */
        tooltip: PropTypes.Requireable<PropTypes.InferProps<React.WeakValidationMap<NestedTooltipShape>>>;
        /**
         * Callback to render a header to be displayed in the Card
         */
        renderHeader: PropTypes.Requireable<(...args: any[]) => any>;
    };
};
export {};
