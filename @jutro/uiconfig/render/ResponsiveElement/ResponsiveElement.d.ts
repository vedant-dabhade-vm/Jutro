/**
 * ResponsiveElement
 * @type {React.FC<PropTypes.InferProps<typeof responsiveElementPropTypes>>}
 */
export const ResponsiveElement: React.FC<PropTypes.InferProps<typeof responsiveElementPropTypes>>;
import React from "react";
import PropTypes from "prop-types";
declare namespace responsiveElementPropTypes {
    const tag: PropTypes.Validator<string>;
    const parentTag: PropTypes.Requireable<string>;
    const children: PropTypes.Requireable<PropTypes.ReactNodeLike>;
    const content: PropTypes.Requireable<PropTypes.ReactNodeLike>;
}
export {};
