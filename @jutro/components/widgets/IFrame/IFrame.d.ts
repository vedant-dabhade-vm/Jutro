import React from 'react';
import { IntlMessageShape } from '@jutro/prop-types';
type AspectRatio = '4/3' | '16/9' | '17/9' | '2/1';
type IFrameProps = {
    /**
     * A unique id of the iframe container
     */
    id: string;
    /**
     * `src` for the iframe
     */
    src: string;
    /**
     * Title for the iframe
     */
    title: IntlMessageShape;
    /**
     * `aspectRatio` for the iframe
     */
    aspectRatio?: AspectRatio;
    /**
     * Height for the iframe container in pixel or percentage format
     */
    height?: string;
    /**
     * `className` for the iframe
     */
    className?: string;
    /**
     * `className` for the loader
     */
    loaderClassName?: string;
    /**
     * Function for the onload event
     */
    onLoad?: () => void;
    /**
     * Show loader when iframe still loading
     */
    showLoader?: boolean;
    /**
     * Hide the iframe border
     */
    noBorder?: boolean;
};
/**
 * IFrame
 */
export declare const IFrame: React.FC<IFrameProps>;
export {};
