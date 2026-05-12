import React from 'react';
import { IntlMessageShape } from '@jutro/prop-types';
type IntlElementProps = {
    /**
     * A unique ID of this element
     */
    id: string;
    /**
     * The html tag to use when rendering the translated message
     */
    tag: React.ElementType | string;
    /**
     * The message that should be translated
     */
    children: IntlMessageShape | React.ReactNode;
};
/**
 * IntlElement
 */
export declare const IntlElement: React.FC<IntlElementProps & {
    dangerouslySetInnerHTML?: string;
}>;
export {};
