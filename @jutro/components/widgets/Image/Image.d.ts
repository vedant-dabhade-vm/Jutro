import React, { JSX } from 'react';
import PropTypes from 'prop-types';
import { IntlMessageShape } from '@jutro/prop-types';
export type ImageProps = Omit<React.ComponentProps<'img'>, 'alt'> & {
    /**
     * Class name for the containing figure node
     */
    containerClassName?: string;
    /**
     * The caption for the figure
     */
    figcaption?: IntlMessageShape;
    /**
     * Show loader when the Image is still loading
     */
    showLoader?: boolean;
    /**
     * Specifies an alternate text for the Image
     */
    alt?: IntlMessageShape;
};
export declare const Image: {
    ({ src, alt, className, figcaption, onError, onLoad, showLoader, dangerouslySetInnerHTML, containerClassName, ...rest }: ImageProps): JSX.Element;
    propTypes: {
        /**
         * Specifies the URL of the Image
         */
        src: PropTypes.Validator<string>;
        /**
         * Specifies an alternate text for the Image
         */
        alt: PropTypes.Requireable<IntlMessageShape>;
        /**
         * Class name for the containing figure node
         */
        containerClassName: PropTypes.Requireable<string>;
        /**
         * Class name for the img node
         */
        className: PropTypes.Requireable<string>;
        /**
         * The caption for the figure
         */
        figcaption: PropTypes.Requireable<IntlMessageShape>;
        /**
         * Specifies the width of the image
         */
        width: PropTypes.Requireable<number>;
        /**
         * Script to be run when an error occurs when the Image is being loaded
         */
        onError: PropTypes.Requireable<(...args: any[]) => any>;
        /**
         * Script to be run when the Image is loaded successfully
         */
        onLoad: PropTypes.Requireable<(...args: any[]) => any>;
        /**
         * Show loader when the Image is still loading
         */
        showLoader: PropTypes.Requireable<boolean>;
    };
    defaultProps: {
        showLoader: boolean;
    };
};
