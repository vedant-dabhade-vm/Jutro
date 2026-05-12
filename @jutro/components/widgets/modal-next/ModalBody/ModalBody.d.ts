/**
 * ModalBody
 * @type {React.FC<PropTypes.InferProps<typeof modalBodyPropTypes>>}
 */
export const ModalBody: React.FC<PropTypes.InferProps<typeof modalBodyPropTypes>>;
import React from "react";
import PropTypes from "prop-types";
declare namespace modalBodyPropTypes {
    const id: PropTypes.Requireable<string>;
    const autoFocus: PropTypes.Requireable<boolean>;
    const contentLayout: PropTypes.Requireable<NonNullable<PropTypes.InferProps<React.WeakValidationMap<import("../../../layouts/Layouts.commons").LayoutShape>> | PropTypes.InferProps<{
        component: PropTypes.Validator<string>;
        componentProps: PropTypes.Requireable<object>;
    }> | null | undefined>>;
    const children: PropTypes.Requireable<PropTypes.ReactNodeLike>;
}
export {};
