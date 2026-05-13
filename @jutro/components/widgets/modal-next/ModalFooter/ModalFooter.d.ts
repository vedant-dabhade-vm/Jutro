/**
 * ModalFooter
 * @type {React.FC<PropTypes.InferProps<typeof modalFooterPropTypes>>}
 */
export const ModalFooter: React.FC<PropTypes.InferProps<typeof modalFooterPropTypes>>;
import React from "react";
import PropTypes from "prop-types";
declare namespace modalFooterPropTypes {
    const contentLayout: PropTypes.Requireable<NonNullable<PropTypes.InferProps<React.WeakValidationMap<import("../../../layouts/Layouts.commons").LayoutShape>> | PropTypes.InferProps<{
        component: PropTypes.Validator<string>;
        componentProps: PropTypes.Requireable<object>;
    }> | null | undefined>>;
    const children: PropTypes.Requireable<PropTypes.ReactNodeLike>;
}
export {};
