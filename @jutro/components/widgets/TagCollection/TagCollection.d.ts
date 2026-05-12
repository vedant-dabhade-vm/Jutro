import React from 'react';
import type { ReactElement } from 'react';
export type TagCollectionProps = {
    /**
     * id of the wrapping component
     * @deprecated since v10.1.0
     */
    id?: string;
    /**
     * Render an expanded collection on initial component load
     */
    expanded?: boolean;
    /**
     * Default state for the number of visible tags, additional items will be represented as single tag (like `+12`)
     */
    groupThreshold?: number;
    /**
     * Custom class name for the tag collection
     */
    className?: string;
    /**
     * Tag components
     */
    children: ReactElement[];
};
export declare const TagCollection: React.FC<TagCollectionProps>;
