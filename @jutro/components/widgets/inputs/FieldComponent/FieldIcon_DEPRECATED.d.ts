export namespace fieldIconPropTypes {
    export { IconPropType as icon };
    export const iconPosition: PropTypes.Requireable<string>;
    export const disabled: PropTypes.Requireable<boolean>;
    export const className: PropTypes.Requireable<string>;
    export const children: PropTypes.Requireable<PropTypes.ReactNodeLike>;
}
/**
 * FieldIcon component definition
 *
 * @type {React.FC<PropTypes.InferProps<typeof fieldIconPropTypes>>}
 *
 * @deprecated since v10.0.0
 */
export const FieldIcon: React.FC<PropTypes.InferProps<typeof fieldIconPropTypes>>;
import { IconPropType } from "@jutro/prop-types/src/iconPropType";
import PropTypes from "prop-types";
import React from "react";
