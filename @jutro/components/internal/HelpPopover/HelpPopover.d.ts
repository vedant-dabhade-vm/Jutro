/**
 * @type {React.FC<PropTypes.InferProps<typeof helpPopoverPropTypes>>}
 */
export const HelpPopover: React.FC<PropTypes.InferProps<typeof helpPopoverPropTypes>>;
import React from "react";
import PropTypes from "prop-types";
declare namespace helpPopoverPropTypes {
    export const id: PropTypes.Validator<string>;
    export const children: PropTypes.Requireable<PropTypes.ReactNodeLike>;
    export { intlMessageShape as title };
    export const footerLink: PropTypes.Requireable<NonNullable<import("@jutro/prop-types").IntlMessageShape | import("@jutro/prop-types").LinkPropTypes | null | undefined>>;
    export const renderTrigger: PropTypes.Validator<(...args: any[]) => any>;
}
import { intlMessageShape } from "@jutro/prop-types/src/intlMessageShape";
export {};
