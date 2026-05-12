export function ToggleButtonLegacy({ id, disabled, option, styleClasses, active, activeKeypress, value, handleButtonClick, onFocus, onBlur, icon, iconClassName, iconPosition, iconSize, ariaLabel, }: {
    id: any;
    disabled: any;
    option: any;
    styleClasses: any;
    active: any;
    activeKeypress: any;
    value: any;
    handleButtonClick: any;
    onFocus: any;
    onBlur: any;
    icon: any;
    iconClassName: any;
    iconPosition: any;
    iconSize: any;
    ariaLabel: any;
}): React.JSX.Element;
export namespace ToggleButtonLegacy {
    export { toggleButtonPropTypes as propTypes };
}
import React from "react";
declare namespace toggleButtonPropTypes {
    export const id: PropTypes.Requireable<string>;
    export const disabled: PropTypes.Requireable<boolean>;
    export const theme: PropTypes.Validator<any>;
    export const option: PropTypes.Requireable<object>;
    export const styleClasses: PropTypes.Requireable<string>;
    export const active: PropTypes.Requireable<string>;
    export const activeKeypress: PropTypes.Requireable<string>;
    export const uniqueId: PropTypes.Requireable<string>;
    export { defaultAvailableValuePropType as value };
    export const handleButtonClick: PropTypes.Requireable<(...args: any[]) => any>;
    export const onFocus: PropTypes.Requireable<(...args: any[]) => any>;
    export const onBlur: PropTypes.Requireable<(...args: any[]) => any>;
    export const iconClassName: PropTypes.Requireable<string>;
    export { IconPropType as icon };
    export const iconPosition: PropTypes.Requireable<"left" | "right">;
    export const iconSize: PropTypes.Requireable<string>;
    export { intlMessageShape as ariaLabel };
}
import PropTypes from "prop-types";
import { defaultAvailableValuePropType } from "@jutro/prop-types";
import { IconPropType } from "@jutro/prop-types/src/iconPropType";
import { intlMessageShape } from "@jutro/prop-types/src/intlMessageShape";
export {};
