/// <reference types="lodash" />
/// <reference types="trusted-types" />
import React from 'react';
import PropTypes from 'prop-types';
import type { BreakpointConsumerProps } from '../breakpoint/breakpoint.utils';
import type { GridBaseProps, GridItemProps } from './types';
export type GridLayoutBaseProps = Omit<GridBaseProps, 'children' | 'phone' | 'phoneWide' | 'tablet'> & Required<Pick<GridBaseProps, 'children'>> & {
    /**
     * `GridItem` properties that will to be applied to each child by default.
     */
    defaultGridItem?: Omit<GridItemProps, 'children'>;
    /**
     * An array of GridItem properties to be applied to child with the same index.
     * If provided, it will extends/override the `defaultGridItem` properties for each item.
     * Passing `null` or `undefined` will skip applying it to GridItem.
     */
    gridItems?: Array<Omit<GridItemProps, 'children'> | undefined | null>;
};
export type GridLayoutProps = BreakpointConsumerProps<GridLayoutBaseProps>;
/**
 * Renders a CSS Grid and applies GridItem styles to each child
 * (using GridItem's `clone` property (React.cloneElement)).
 * For tablet and mobile renders single column grid by default.
 */
export declare const GridLayout: React.FC<GridLayoutProps>;
export declare const gridLayoutPropsWithoutChildren: {
    /**
     * `GridItem` properties that will to be applied to each child by default.
     */
    defaultGridItem: PropTypes.Requireable<PropTypes.InferProps<import("lodash").Omit<React.WeakValidationMap<GridItemProps>, "children">>>;
    /**
     * An array of GridItem properties to be applied to child with the same index.
     * If provided, it will extends/override the `defaultGridItem` properties for each item.
     * Passing `null` or `undefined` will skip applying it to GridItem.
     */
    gridItems: PropTypes.Requireable<(PropTypes.InferProps<import("lodash").Omit<React.WeakValidationMap<GridItemProps>, "children">> | null | undefined)[]>;
    /**
     * Include any GridLayout property for use at 'phone' breakpoint
     */
    phone: PropTypes.Requireable<object>;
    /**
     * Include any GridLayout property for use at 'phoneWide' breakpoint
     */
    phoneWide: PropTypes.Requireable<object>;
    /**
     * Include any GridLayout property for use at 'tablet' breakpoint;
     */
    tablet: PropTypes.Requireable<object>;
    key?: React.Validator<React.Key | null | undefined> | undefined;
    defaultValue?: React.Validator<string | number | readonly string[] | null | undefined> | undefined;
    id?: React.Validator<string | null | undefined> | undefined;
    title?: React.Validator<string | null | undefined> | undefined;
    className?: React.Validator<string | null | undefined> | undefined;
    onClick?: React.Validator<React.MouseEventHandler<HTMLDivElement> | null | undefined> | undefined;
    rel?: React.Validator<string | null | undefined> | undefined;
    children?: React.Validator<React.ReactNode> | undefined;
    prefix?: React.Validator<string | null | undefined> | undefined;
    slot?: React.Validator<string | null | undefined> | undefined;
    style?: React.Validator<React.CSSProperties | null | undefined> | undefined;
    dir?: React.Validator<string | null | undefined> | undefined;
    dangerouslySetInnerHTML?: React.Validator<{
        __html: string | TrustedHTML;
    } | null | undefined> | undefined;
    defaultChecked?: React.Validator<boolean | null | undefined> | undefined;
    suppressContentEditableWarning?: React.Validator<boolean | null | undefined> | undefined;
    suppressHydrationWarning?: React.Validator<boolean | null | undefined> | undefined;
    accessKey?: React.Validator<string | null | undefined> | undefined;
    autoFocus?: React.Validator<boolean | null | undefined> | undefined;
    contentEditable?: React.Validator<(boolean | "true" | "false") | "inherit" | "plaintext-only" | null | undefined> | undefined;
    contextMenu?: React.Validator<string | null | undefined> | undefined;
    draggable?: React.Validator<(boolean | "true" | "false") | null | undefined> | undefined;
    hidden?: React.Validator<boolean | null | undefined> | undefined;
    lang?: React.Validator<string | null | undefined> | undefined;
    nonce?: React.Validator<string | null | undefined> | undefined;
    spellCheck?: React.Validator<(boolean | "true" | "false") | null | undefined> | undefined;
    tabIndex?: React.Validator<number | null | undefined> | undefined;
    translate?: React.Validator<"yes" | "no" | null | undefined> | undefined;
    radioGroup?: React.Validator<string | null | undefined> | undefined;
    role?: React.Validator<React.AriaRole | null | undefined> | undefined;
    about?: React.Validator<string | null | undefined> | undefined;
    content?: React.Validator<string | null | undefined> | undefined;
    datatype?: React.Validator<string | null | undefined> | undefined;
    inlist?: React.Validator<any> | undefined;
    property?: React.Validator<string | null | undefined> | undefined;
    resource?: React.Validator<string | null | undefined> | undefined;
    rev?: React.Validator<string | null | undefined> | undefined;
    typeof?: React.Validator<string | null | undefined> | undefined;
    vocab?: React.Validator<string | null | undefined> | undefined;
    autoCapitalize?: React.Validator<string | null | undefined> | undefined;
    autoCorrect?: React.Validator<string | null | undefined> | undefined;
    autoSave?: React.Validator<string | null | undefined> | undefined;
    color?: React.Validator<string | null | undefined> | undefined;
    itemProp?: React.Validator<string | null | undefined> | undefined;
    itemScope?: React.Validator<boolean | null | undefined> | undefined;
    itemType?: React.Validator<string | null | undefined> | undefined;
    itemID?: React.Validator<string | null | undefined> | undefined;
    itemRef?: React.Validator<string | null | undefined> | undefined;
    results?: React.Validator<number | null | undefined> | undefined;
    security?: React.Validator<string | null | undefined> | undefined;
    unselectable?: React.Validator<"on" | "off" | null | undefined> | undefined;
    inputMode?: React.Validator<"text" | "search" | "numeric" | "none" | "tel" | "url" | "email" | "decimal" | null | undefined> | undefined;
    is?: React.Validator<string | null | undefined> | undefined;
    "aria-activedescendant"?: React.Validator<string | null | undefined> | undefined;
    "aria-atomic"?: React.Validator<(boolean | "true" | "false") | null | undefined> | undefined;
    "aria-autocomplete"?: React.Validator<"none" | "list" | "inline" | "both" | null | undefined> | undefined;
    "aria-braillelabel"?: React.Validator<string | null | undefined> | undefined;
    "aria-brailleroledescription"?: React.Validator<string | null | undefined> | undefined;
    "aria-busy"?: React.Validator<(boolean | "true" | "false") | null | undefined> | undefined;
    "aria-checked"?: React.Validator<boolean | "true" | "false" | "mixed" | null | undefined> | undefined;
    "aria-colcount"?: React.Validator<number | null | undefined> | undefined;
    "aria-colindex"?: React.Validator<number | null | undefined> | undefined;
    "aria-colindextext"?: React.Validator<string | null | undefined> | undefined;
    "aria-colspan"?: React.Validator<number | null | undefined> | undefined;
    "aria-controls"?: React.Validator<string | null | undefined> | undefined;
    "aria-current"?: React.Validator<boolean | "true" | "false" | "time" | "page" | "step" | "location" | "date" | null | undefined> | undefined;
    "aria-describedby"?: React.Validator<string | null | undefined> | undefined;
    "aria-description"?: React.Validator<string | null | undefined> | undefined;
    "aria-details"?: React.Validator<string | null | undefined> | undefined;
    "aria-disabled"?: React.Validator<(boolean | "true" | "false") | null | undefined> | undefined;
    "aria-dropeffect"?: React.Validator<"link" | "copy" | "none" | "execute" | "move" | "popup" | null | undefined> | undefined;
    "aria-errormessage"?: React.Validator<string | null | undefined> | undefined;
    "aria-expanded"?: React.Validator<(boolean | "true" | "false") | null | undefined> | undefined;
    "aria-flowto"?: React.Validator<string | null | undefined> | undefined;
    "aria-grabbed"?: React.Validator<(boolean | "true" | "false") | null | undefined> | undefined;
    "aria-haspopup"?: React.Validator<boolean | "true" | "false" | "dialog" | "menu" | "grid" | "listbox" | "tree" | null | undefined> | undefined;
    "aria-hidden"?: React.Validator<(boolean | "true" | "false") | null | undefined> | undefined;
    "aria-invalid"?: React.Validator<boolean | "true" | "false" | "grammar" | "spelling" | null | undefined> | undefined;
    "aria-keyshortcuts"?: React.Validator<string | null | undefined> | undefined;
    "aria-label"?: React.Validator<string | null | undefined> | undefined;
    "aria-labelledby"?: React.Validator<string | null | undefined> | undefined;
    "aria-level"?: React.Validator<number | null | undefined> | undefined;
    "aria-live"?: React.Validator<"off" | "assertive" | "polite" | null | undefined> | undefined;
    "aria-modal"?: React.Validator<(boolean | "true" | "false") | null | undefined> | undefined;
    "aria-multiline"?: React.Validator<(boolean | "true" | "false") | null | undefined> | undefined;
    "aria-multiselectable"?: React.Validator<(boolean | "true" | "false") | null | undefined> | undefined;
    "aria-orientation"?: React.Validator<"horizontal" | "vertical" | null | undefined> | undefined;
    "aria-owns"?: React.Validator<string | null | undefined> | undefined;
    "aria-placeholder"?: React.Validator<string | null | undefined> | undefined;
    "aria-posinset"?: React.Validator<number | null | undefined> | undefined;
    "aria-pressed"?: React.Validator<boolean | "true" | "false" | "mixed" | null | undefined> | undefined;
    "aria-readonly"?: React.Validator<(boolean | "true" | "false") | null | undefined> | undefined;
    "aria-relevant"?: React.Validator<"text" | "additions" | "additions removals" | "additions text" | "all" | "removals" | "removals additions" | "removals text" | "text additions" | "text removals" | null | undefined> | undefined;
    "aria-required"?: React.Validator<(boolean | "true" | "false") | null | undefined> | undefined;
    "aria-roledescription"?: React.Validator<string | null | undefined> | undefined;
    "aria-rowcount"?: React.Validator<number | null | undefined> | undefined;
    "aria-rowindex"?: React.Validator<number | null | undefined> | undefined;
    "aria-rowindextext"?: React.Validator<string | null | undefined> | undefined;
    "aria-rowspan"?: React.Validator<number | null | undefined> | undefined;
    "aria-selected"?: React.Validator<(boolean | "true" | "false") | null | undefined> | undefined;
    "aria-setsize"?: React.Validator<number | null | undefined> | undefined;
    "aria-sort"?: React.Validator<"none" | "ascending" | "descending" | "other" | null | undefined> | undefined;
    "aria-valuemax"?: React.Validator<number | null | undefined> | undefined;
    "aria-valuemin"?: React.Validator<number | null | undefined> | undefined;
    "aria-valuenow"?: React.Validator<number | null | undefined> | undefined;
    "aria-valuetext"?: React.Validator<string | null | undefined> | undefined;
    onCopy?: React.Validator<React.ClipboardEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onCopyCapture?: React.Validator<React.ClipboardEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onCut?: React.Validator<React.ClipboardEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onCutCapture?: React.Validator<React.ClipboardEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onPaste?: React.Validator<React.ClipboardEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onPasteCapture?: React.Validator<React.ClipboardEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onCompositionEnd?: React.Validator<React.CompositionEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onCompositionEndCapture?: React.Validator<React.CompositionEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onCompositionStart?: React.Validator<React.CompositionEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onCompositionStartCapture?: React.Validator<React.CompositionEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onCompositionUpdate?: React.Validator<React.CompositionEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onCompositionUpdateCapture?: React.Validator<React.CompositionEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onFocus?: React.Validator<React.FocusEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onFocusCapture?: React.Validator<React.FocusEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onBlur?: React.Validator<React.FocusEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onBlurCapture?: React.Validator<React.FocusEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onChange?: React.Validator<React.FormEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onChangeCapture?: React.Validator<React.FormEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onBeforeInput?: React.Validator<React.FormEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onBeforeInputCapture?: React.Validator<React.FormEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onInput?: React.Validator<React.FormEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onInputCapture?: React.Validator<React.FormEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onReset?: React.Validator<React.FormEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onResetCapture?: React.Validator<React.FormEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onSubmit?: React.Validator<React.FormEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onSubmitCapture?: React.Validator<React.FormEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onInvalid?: React.Validator<React.FormEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onInvalidCapture?: React.Validator<React.FormEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onLoad?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onLoadCapture?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onError?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onErrorCapture?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onKeyDown?: React.Validator<React.KeyboardEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onKeyDownCapture?: React.Validator<React.KeyboardEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onKeyPress?: React.Validator<React.KeyboardEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onKeyPressCapture?: React.Validator<React.KeyboardEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onKeyUp?: React.Validator<React.KeyboardEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onKeyUpCapture?: React.Validator<React.KeyboardEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onAbort?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onAbortCapture?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onCanPlay?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onCanPlayCapture?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onCanPlayThrough?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onCanPlayThroughCapture?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onDurationChange?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onDurationChangeCapture?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onEmptied?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onEmptiedCapture?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onEncrypted?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onEncryptedCapture?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onEnded?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onEndedCapture?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onLoadedData?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onLoadedDataCapture?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onLoadedMetadata?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onLoadedMetadataCapture?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onLoadStart?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onLoadStartCapture?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onPause?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onPauseCapture?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onPlay?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onPlayCapture?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onPlaying?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onPlayingCapture?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onProgress?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onProgressCapture?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onRateChange?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onRateChangeCapture?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onResize?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onResizeCapture?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onSeeked?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onSeekedCapture?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onSeeking?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onSeekingCapture?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onStalled?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onStalledCapture?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onSuspend?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onSuspendCapture?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onTimeUpdate?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onTimeUpdateCapture?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onVolumeChange?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onVolumeChangeCapture?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onWaiting?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onWaitingCapture?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onAuxClick?: React.Validator<React.MouseEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onAuxClickCapture?: React.Validator<React.MouseEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onClickCapture?: React.Validator<React.MouseEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onContextMenu?: React.Validator<React.MouseEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onContextMenuCapture?: React.Validator<React.MouseEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onDoubleClick?: React.Validator<React.MouseEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onDoubleClickCapture?: React.Validator<React.MouseEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onDrag?: React.Validator<React.DragEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onDragCapture?: React.Validator<React.DragEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onDragEnd?: React.Validator<React.DragEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onDragEndCapture?: React.Validator<React.DragEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onDragEnter?: React.Validator<React.DragEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onDragEnterCapture?: React.Validator<React.DragEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onDragExit?: React.Validator<React.DragEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onDragExitCapture?: React.Validator<React.DragEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onDragLeave?: React.Validator<React.DragEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onDragLeaveCapture?: React.Validator<React.DragEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onDragOver?: React.Validator<React.DragEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onDragOverCapture?: React.Validator<React.DragEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onDragStart?: React.Validator<React.DragEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onDragStartCapture?: React.Validator<React.DragEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onDrop?: React.Validator<React.DragEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onDropCapture?: React.Validator<React.DragEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onMouseDown?: React.Validator<React.MouseEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onMouseDownCapture?: React.Validator<React.MouseEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onMouseEnter?: React.Validator<React.MouseEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onMouseLeave?: React.Validator<React.MouseEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onMouseMove?: React.Validator<React.MouseEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onMouseMoveCapture?: React.Validator<React.MouseEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onMouseOut?: React.Validator<React.MouseEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onMouseOutCapture?: React.Validator<React.MouseEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onMouseOver?: React.Validator<React.MouseEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onMouseOverCapture?: React.Validator<React.MouseEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onMouseUp?: React.Validator<React.MouseEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onMouseUpCapture?: React.Validator<React.MouseEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onSelect?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onSelectCapture?: React.Validator<React.ReactEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onTouchCancel?: React.Validator<React.TouchEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onTouchCancelCapture?: React.Validator<React.TouchEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onTouchEnd?: React.Validator<React.TouchEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onTouchEndCapture?: React.Validator<React.TouchEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onTouchMove?: React.Validator<React.TouchEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onTouchMoveCapture?: React.Validator<React.TouchEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onTouchStart?: React.Validator<React.TouchEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onTouchStartCapture?: React.Validator<React.TouchEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onPointerDown?: React.Validator<React.PointerEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onPointerDownCapture?: React.Validator<React.PointerEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onPointerMove?: React.Validator<React.PointerEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onPointerMoveCapture?: React.Validator<React.PointerEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onPointerUp?: React.Validator<React.PointerEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onPointerUpCapture?: React.Validator<React.PointerEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onPointerCancel?: React.Validator<React.PointerEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onPointerCancelCapture?: React.Validator<React.PointerEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onPointerEnter?: React.Validator<React.PointerEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onPointerEnterCapture?: React.Validator<React.PointerEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onPointerLeave?: React.Validator<React.PointerEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onPointerLeaveCapture?: React.Validator<React.PointerEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onPointerOver?: React.Validator<React.PointerEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onPointerOverCapture?: React.Validator<React.PointerEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onPointerOut?: React.Validator<React.PointerEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onPointerOutCapture?: React.Validator<React.PointerEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onGotPointerCapture?: React.Validator<React.PointerEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onGotPointerCaptureCapture?: React.Validator<React.PointerEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onLostPointerCapture?: React.Validator<React.PointerEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onLostPointerCaptureCapture?: React.Validator<React.PointerEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onScroll?: React.Validator<React.UIEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onScrollCapture?: React.Validator<React.UIEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onWheel?: React.Validator<React.WheelEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onWheelCapture?: React.Validator<React.WheelEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onAnimationStart?: React.Validator<React.AnimationEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onAnimationStartCapture?: React.Validator<React.AnimationEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onAnimationEnd?: React.Validator<React.AnimationEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onAnimationEndCapture?: React.Validator<React.AnimationEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onAnimationIteration?: React.Validator<React.AnimationEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onAnimationIterationCapture?: React.Validator<React.AnimationEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onTransitionEnd?: React.Validator<React.TransitionEventHandler<HTMLDivElement> | null | undefined> | undefined;
    onTransitionEndCapture?: React.Validator<React.TransitionEventHandler<HTMLDivElement> | null | undefined> | undefined;
    ref?: React.Validator<((instance: HTMLDivElement | null) => void) | React.RefObject<HTMLDivElement> | null | undefined> | undefined;
    columns?: React.Validator<(string | number)[] | null | undefined> | undefined;
    repeat?: React.Validator<string | number | null | undefined> | undefined;
    rows?: React.Validator<(string | number)[] | null | undefined> | undefined;
    autoRows?: React.Validator<(string | number)[] | null | undefined> | undefined;
    autoColumns?: React.Validator<(string | number)[] | null | undefined> | undefined;
    gap?: React.Validator<"small" | "medium" | "large" | "none" | null | undefined> | undefined;
    hgap?: React.Validator<"small" | "medium" | "large" | "none" | null | undefined> | undefined;
    columnGap?: React.Validator<"small" | "medium" | "large" | "none" | null | undefined> | undefined;
    vgap?: React.Validator<"small" | "medium" | "large" | "none" | null | undefined> | undefined;
    rowGap?: React.Validator<"small" | "medium" | "large" | "none" | null | undefined> | undefined;
    valignContent?: React.Validator<"top" | "bottom" | "middle" | "baseline" | "stretch" | null | undefined> | undefined;
    alignContent?: React.Validator<"center" | "baseline" | "stretch" | "start" | "end" | null | undefined> | undefined;
    justifyContent?: React.Validator<"right" | "left" | "center" | "stretch" | "start" | "end" | "around" | "between" | "evenly" | null | undefined> | undefined;
    valignItems?: React.Validator<"top" | "bottom" | "middle" | "baseline" | "stretch" | null | undefined> | undefined;
    alignItems?: React.Validator<"center" | "baseline" | "stretch" | "start" | "end" | null | undefined> | undefined;
    justifyItems?: React.Validator<"right" | "left" | "center" | "stretch" | "start" | "end" | "around" | "between" | "evenly" | null | undefined> | undefined;
    tag?: React.Validator<string | React.ComponentClass<any, any> | React.FunctionComponent<any> | null | undefined> | undefined;
    blockPointerEvents?: React.Validator<boolean | null | undefined> | undefined;
};
export declare const gridLayoutProps: React.WeakValidationMap<GridLayoutProps>;
