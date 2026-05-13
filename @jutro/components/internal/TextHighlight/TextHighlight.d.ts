import React from 'react';
import { ReactComponentLike } from 'prop-types';
type TextHighlightProps = {
    /**
     * Translated label whose parts will be highlighted
     */
    label: string;
    /**
     * Array of indices that will be highlighted.
     * Each item represent interval, which is closed from left side (start) and open from right side (end).
     * For instance, if label is 'abcdefghi' and highlightParts are [{ start: 1, end: 3 }, { start: 6, end: 7 }]
     * highlighted parts will be 'bc' and 'g'.
     */
    highlightParts: Array<{
        start: number;
        end: number;
    }>;
    /**
     * Classname applied to highlight tags
     */
    highlightClassName?: string;
    /**
     * Tag, which will be used for highlighted parts.
     * By default, 'mark' element will be used.
     */
    highlightTag?: ReactComponentLike;
    /**
     * Classname applied to label wrapper tag
     */
    className?: string;
    /**
     * Tag, which will be used for label wrapper.
     * By default, 'span' element will be used.
     */
    tag?: ReactComponentLike;
};
export declare const TextHighlight: React.FC<TextHighlightProps>;
export {};
