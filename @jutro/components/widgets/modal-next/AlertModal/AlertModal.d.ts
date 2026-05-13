/**
 * AlertModal
 * @type {React.FC<PropTypes.InferProps<typeof alertModalPropTypes>>}
 */
export const AlertModal: React.FC<PropTypes.InferProps<typeof alertModalPropTypes>>;
import React from "react";
import PropTypes from "prop-types";
declare namespace alertModalPropTypes {
    export const isOpen: PropTypes.Requireable<boolean>;
    export const onResolve: PropTypes.Validator<(...args: any[]) => any>;
    export const parentSelector: PropTypes.Requireable<(...args: any[]) => any>;
    export { IconPropType as icon };
    export const title: PropTypes.Validator<NonNullable<import("@jutro/prop-types").IntlMessageShape>>;
    export { intlMessageShape as message };
    export const status: PropTypes.Requireable<string>;
    export { intlMessageShape as confirmButtonText };
}
import { IconPropType } from "@jutro/prop-types/src/iconPropType";
import { intlMessageShape } from "@jutro/prop-types/src/intlMessageShape";
export {};
