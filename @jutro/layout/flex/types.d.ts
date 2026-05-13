/// <reference types="react" />
export declare const GAP_VALUES: readonly ["none", "small", "medium", "large"];
export declare const WRAP_VALUES: readonly ["true", "false", "reverse"];
export declare const DIRECTION_VALUES: readonly ["row", "rowReverse", "column", "columnReverse"];
export declare const ALIGN_ITEMS_VALUES: readonly ["top", "middle", "bottom", "left", "center", "right", "baseline", "stretch", "start", "end"];
export declare const ALIGN_ITEMS_VALUES_DEPRECATED: readonly ["top", "middle", "bottom", "left", "right"];
export declare const ALIGN_CONTENT_VALUES: readonly ["top", "middle", "bottom", "left", "center", "right", "baseline", "stretch", "start", "end"];
export declare const ALIGN_CONTENT_VALUES_DEPRECATED: readonly ["top", "middle", "bottom", "left", "right"];
export declare const JUSTIFY_CONTENT_VALUES: readonly ["top", "middle", "bottom", "left", "center", "right", "around", "between", "evenly", "start", "end"];
export declare const JUSTIFY_CONTENT_VALUES_DEPRECATED: readonly ["top", "middle", "bottom", "left", "right"];
export type AlignItemsValues = Exclude<(typeof ALIGN_ITEMS_VALUES)[number], (typeof ALIGN_ITEMS_VALUES_DEPRECATED)[number]>;
export type AlignContentValues = Exclude<(typeof ALIGN_CONTENT_VALUES)[number], (typeof ALIGN_CONTENT_VALUES_DEPRECATED)[number]>;
export type JustifyContentValues = Exclude<(typeof JUSTIFY_CONTENT_VALUES)[number], (typeof JUSTIFY_CONTENT_VALUES_DEPRECATED)[number]>;
type FlexBaseProps = React.ComponentPropsWithRef<'div'> & {
    /**
     * Gap between rows and columns ('none', 'small', 'medium', 'large')
     * @default 'medium'
     */
    gap?: (typeof GAP_VALUES)[number];
    /**
     * Align all items within the grid in the axis opposite to its direction
     * NOTE: 'top', 'middle', 'bottom', 'right' and 'left' values are deprecated since 10.9.0, use any other value instead
     */
    alignItems?: (typeof ALIGN_ITEMS_VALUES)[number];
    /**
     * Align the flex within its container in the axis opposite to its direction
     * NOTE: 'top', 'middle', 'bottom', 'right' and 'left' values are deprecated since 10.9.0, use any other value instead
     */
    alignContent?: (typeof ALIGN_CONTENT_VALUES)[number];
    /**
     * Justify the content in the flex direction: horizontally if direction is 'row' (default) or vertically if direction is 'column'
     * NOTE: 'top', 'middle', 'bottom', 'right' and 'left' values are deprecated since 10.9.0, use any other value instead
     */
    justifyContent?: (typeof JUSTIFY_CONTENT_VALUES)[number];
    /**
     * Set the flex direction (row, rowReverse, column, columnReverse)
     * @default 'row'
     */
    direction?: (typeof DIRECTION_VALUES)[number];
    /**
     * Optional DOM tag to render
     */
    tag?: React.ElementType | string;
    /**
     * Theme to apply to the component
     */
    theme?: {
        getStyle: any;
    };
    /**
     * Wrap (true), don't wrap (false), reverse wrap (reverse) flex items in the container
     * @default true
     */
    wrap?: boolean | (typeof WRAP_VALUES)[number];
};
export type FlexProps = FlexBaseProps & {
    /**
     * Include any Flex property for use at the 'tablet' breakpoint
     * @deprecated since 10.9.0
     */
    tablet?: FlexBaseProps;
    /**
     * Include any Flex property for use at the 'phoneWide' breakpoint
     * @deprecated since 10.9.0
     */
    phoneWide?: FlexBaseProps;
    /**
     * Include any Flex property for use at the 'phone' breakpoint
     * @deprecated since 10.9.0
     */
    phone?: FlexBaseProps;
};
export declare const ALIGN_SELF_VALUES: readonly ["top", "middle", "bottom", "left", "center", "right", "baseline", "stretch", "start", "end"];
export declare const ALIGN_SELF_VALUES_DEPRECATED: readonly ["top", "middle", "bottom", "left", "right"];
export declare const TEXT_ALIGN_VALUES: readonly ["left", "center", "right"];
export type AlignSelfValues = Exclude<(typeof ALIGN_SELF_VALUES)[number], (typeof ALIGN_SELF_VALUES_DEPRECATED)[number]>;
type FlexItemBaseProps = React.ComponentPropsWithRef<'div'> & {
    /**
     * If true, the FlexItem is visible
     * @deprecated since 10.9.0
     */
    visible?: boolean;
    /**
     * The flex grow property
     */
    grow?: number | string;
    /**
     * The flex shrink property
     */
    shrink?: number | string;
    /**
     * Specifies the initial length of a flexible item
     */
    basis?: number | string;
    /**
     * Horizontally align the contents of the column
     * @deprecated since 10.9.0
     */
    textAlign?: (typeof TEXT_ALIGN_VALUES)[number];
    /**
     * Align the flex item according to the cross axis of the flex direction
     * NOTE: 'top', 'middle', 'bottom', 'right' and 'left' values are deprecated since 10.9.0, use any other value instead
     */
    alignSelf?: (typeof ALIGN_SELF_VALUES)[number];
    /**
     * Dom tag to use
     */
    tag?: React.ElementType | string;
};
export type FlexItemProps = FlexItemBaseProps & {
    /**
     * Include any FlexItem property for use at the 'tablet' breakpoint
     * @deprecated since 10.9.0
     */
    tablet?: FlexItemBaseProps;
    /**
     * Include any FlexItem property for use at the 'phoneWide' breakpoint
     * @deprecated since 10.9.0
     */
    phoneWide?: FlexItemBaseProps;
    /**
     * Include any FlexItem property for use at the 'phone' breakpoint
     * @deprecated since 10.9.0
     */
    phone?: FlexItemBaseProps;
};
export {};
