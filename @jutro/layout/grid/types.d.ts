/// <reference types="react" />
export declare const GAP_VALUES: readonly ["none", "small", "medium", "large"];
export declare const DEPRECATED_ALIGMENT_VALUES: readonly ["top", "middle", "bottom", "baseline", "stretch"];
export declare const ALIGMENT_VALUES: readonly ["start", "center", "end", "baseline", "stretch"];
export declare const JUSTIFICATION_VALUES: readonly ["start", "center", "end", "around", "between", "evenly", "stretch"];
export declare const DEPRECATED_JUSTIFICATION_VALUES: readonly ["left", "right"];
export declare const ALL_JUSTIFICATION_VALUES: readonly ["left", "right", "start", "center", "end", "around", "between", "evenly", "stretch"];
export type GridBaseProps = React.ComponentPropsWithRef<'div'> & {
    /**
     * Define explicit column widths
     */
    columns?: Array<string | number>;
    /**
     * Repeat columns. Takes value of columns prop and wraps it with `repeat()` function before passing to `grid-template-columns`
     * @deprecated since 10.9.0
     */
    repeat?: 'auto-fit' | 'auto-fill' | number | string;
    /**
     * Define explicit row heights
     */
    rows?: Array<string | number>;
    /**
     * Height of rows that are not explicitly sized by 'rows' property
     */
    autoRows?: Array<string | number>;
    /**
     * Width of columns that are not explicitly sized by 'columns' property
     */
    autoColumns?: Array<string | number>;
    /**
     * Gap between rows and columns ('none', 'small', 'medium', 'large')
     * @default 'medium'
     */
    gap?: (typeof GAP_VALUES)[number];
    /**
     * Gap between columns ('none', 'small', 'medium', 'large').
     * If unspecified, falls back to the 'gap' property.
     * @deprecated since 10.9.0, use `columnGap` instead
     */
    hgap?: (typeof GAP_VALUES)[number];
    /**
     * Gap between columns ('none', 'small', 'medium', 'large').
     * If unspecified, falls back to the 'gap' property.
     */
    columnGap?: (typeof GAP_VALUES)[number];
    /**
     * Gap between rows ('none', 'small', 'medium', 'large').
     * If unspecified, falls back to the 'gap' property.
     * @deprecated since 10.9.0, use `rowGap` instead
     */
    vgap?: (typeof GAP_VALUES)[number];
    /**
     * Gap between rows ('none', 'small', 'medium', 'large').
     * If unspecified, falls back to the 'gap' property.
     */
    rowGap?: (typeof GAP_VALUES)[number];
    /**
     * Align rows vertically within grid container
     * @deprecated since 10.9.0, use `alignContent` instead
     */
    valignContent?: (typeof DEPRECATED_ALIGMENT_VALUES)[number];
    /**
     * Align rows vertically within grid container
     */
    alignContent?: (typeof ALIGMENT_VALUES)[number];
    /**
     * Align columns horizontally within grid container
     * NOTICE: 'left' and 'right' values are deprecated since 10.9.0, use 'start' and 'end' instead
     */
    justifyContent?: (typeof JUSTIFICATION_VALUES)[number] | (typeof DEPRECATED_JUSTIFICATION_VALUES)[number];
    /**
     * Align items vertically within their containers
     * @deprecated since 10.9.0, use `alignItems` instead
     */
    valignItems?: (typeof DEPRECATED_ALIGMENT_VALUES)[number];
    /**
     * Align items vertically within their containers
     */
    alignItems?: (typeof ALIGMENT_VALUES)[number];
    /**
     * Align items horizontally within their containers
     * NOTICE: 'left' and 'right' values are deprecated since 10.9.0, use 'start' and 'end' instead
     */
    justifyItems?: (typeof JUSTIFICATION_VALUES)[number] | (typeof DEPRECATED_JUSTIFICATION_VALUES)[number];
    /**
     * Optional dom tag to render
     */
    tag?: React.ElementType | string;
    /**
     * If true, pointer events will be blocked for any internal content.
     * @deprecated since 10.9.0
     */
    blockPointerEvents?: boolean;
};
export type GridProps = GridBaseProps & {
    /**
     * Include any Grid property for use at the 'tablet' breakpoint
     * @deprecated since 10.9.0
     */
    tablet?: GridBaseProps;
    /**
     * Include any Grid property for use at the 'phoneWide' breakpoint
     * @deprecated since 10.9.0
     */
    phoneWide?: GridBaseProps;
    /**
     * Include any Grid property for use at the 'phone' breakpoint
     * @deprecated since 10.9.0
     */
    phone?: GridBaseProps;
};
export declare const TEXT_ALIGN_VALUES: readonly ["left", "center", "right"];
export declare const VALIGN_VALUES: readonly ["top", "middle", "bottom", "baseline", "stretch"];
export declare const ALIGN_SELF_VALUES: readonly ["start", "center", "end", "baseline", "stretch"];
export declare const JUSTIFY_SELF_VALUES: readonly ["start", "center", "end", "stretch"];
type GridItemBaseProps = React.ComponentPropsWithRef<'div'> & {
    /**
     * Render the child without a tag wrapper. It passes classNames and styles directly to the child element if possible.
     * If not possible, it falls back to wrapping with a tag (for React elements which are not valid).
     * @deprecated since 10.9.0
     */
    clone?: boolean;
    /**
     * If true, item takes full width of the parent grid.
     * Ignored if colStart or colSpan is specified.
     * @deprecated since 10.9.0
     */
    fullWidth?: boolean;
    /**
     * Specify whether the GridItem is visible
     * @deprecated since 10.9.0
     */
    visible?: boolean;
    /**
     * Specifies how many rows will element span
     */
    rowSpan?: number | string;
    /**
     * Specifies a grid item's start row position within the grid
     */
    rowStart?: number | string;
    /**
     * Specifies how many columns will element span
     */
    colSpan?: number | string;
    /**
     * Specifies a grid item's start column position within the grid
     */
    colStart?: number | string;
    /**
     * Align text inside item
     * @deprecated since 10.9.0
     */
    textAlign?: (typeof TEXT_ALIGN_VALUES)[number];
    /**
     * Align item horizontally within its container
     * @deprecated since 10.9.0, use `alignSelf` instead
     */
    valign?: (typeof VALIGN_VALUES)[number];
    /**
     * Align item horizontally within its container
     */
    alignSelf?: (typeof ALIGN_SELF_VALUES)[number];
    /**
     * Align items vertically within their containers
     * @deprecated since 10.9.0, use `justifySelf` instead
     */
    align?: (typeof JUSTIFY_SELF_VALUES)[number];
    /**
     * Align items vertically within their containers
     */
    justifySelf?: (typeof JUSTIFY_SELF_VALUES)[number];
    /**
     * DOM tag to use
     */
    tag?: React.ElementType | string;
};
export type GridItemProps = GridItemBaseProps & {
    /**
     * Include any GridItem property for use at the 'tablet' breakpoint
     * @deprecated since 10.9.0
     */
    tablet?: GridItemBaseProps;
    /**
     * Include any GridItem property for use at the 'phoneWide' breakpoint
     * @deprecated since 10.9.0
     */
    phoneWide?: GridItemBaseProps;
    /**
     * Include any GridItem property for use at the 'phone' breakpoint
     * @deprecated since 10.9.0
     */
    phone?: GridItemBaseProps;
};
export {};
