import PropTypes from 'prop-types';
import type { JSX, WeakValidationMap } from 'react';
import { IntlMessageShape } from './intlMessageShape';
export declare const placementOptions: readonly ["top", "top-start", "top-end", "right", "right-start", "right-end", "bottom", "bottom-start", "bottom-end", "left", "left-start", "left-end", "auto", "auto-start", "auto-end"];
export type PlacementOptions = (typeof placementOptions)[number];
export declare const tooltipBaseProps: WeakValidationMap<TooltipBaseShape>;
export declare const tooltipBaseShape: PropTypes.Requireable<PropTypes.InferProps<WeakValidationMap<TooltipBaseShape>>>;
export type TooltipBaseShape = {
    /**
     * Text to be rendered inside the tooltip
     */
    text?: IntlMessageShape;
    /**
     * Title to be rendered inside the tooltip
     */
    title?: IntlMessageShape;
    /**
     * Text of link to be rendered inside tooltip
     */
    link?: IntlMessageShape;
    /**
     * Url to be opened when user clicks on link text
     */
    href?: IntlMessageShape;
    /**
     * CSS class for title
     * @deprecated since v10.4.0 Please do not use titleClass prop. It will be removed in the future
     */
    titleClass?: string;
    /**
     * CSS class for text
     * @deprecated since v10.4.0 Please do not use textClass prop. It will be removed in the future
     */
    textClass?: string;
    /**
     * CSS class for link
     * @deprecated since v10.4.0 Please do not use linkClass prop. It will be removed in the future
     */
    linkClass?: string;
    /**
     * Function to render custom content in the tooltip. Overrides default content.
     * When provided `link`, `href`, `text` and `title` properties are ignored.
     */
    renderContent?: () => JSX.Element;
};
type TooltipShape = TooltipBaseShape & {
    placement?: PlacementOptions;
};
export declare const tooltipShape: PropTypes.Requireable<PropTypes.InferProps<WeakValidationMap<TooltipShape>>>;
/**
 * Configuration options for tooltips nested within other components
 */
export declare const nestedTooltipShape: PropTypes.Requireable<PropTypes.InferProps<WeakValidationMap<NestedTooltipShape>>>;
export type NestedTooltipShape = TooltipBaseShape & {
    /**
     * Used to identify the component. Referenced to find it in the document tree
     */
    id?: string;
    /**
     * Icon to be displayed
     */
    icon?: string;
};
/**
 * Default PropTypes shape for common tooltip shape for new fields
 */
export declare const fieldsTooltipShape: PropTypes.Requireable<NonNullable<IntlMessageShape | PropTypes.InferProps<WeakValidationMap<{
    text: IntlMessageShape;
    trigger?: string | undefined;
}>> | null | undefined>>;
export type FieldsTooltipShape = {
    text: IntlMessageShape;
    trigger?: string;
} | IntlMessageShape;
export {};
