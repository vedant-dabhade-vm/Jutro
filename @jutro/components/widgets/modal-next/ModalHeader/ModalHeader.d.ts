export namespace modalClassMap {
    namespace warning {
        const status: string;
        const icon: string;
    }
    namespace error {
        const status_1: string;
        export { status_1 as status };
        const icon_1: string;
        export { icon_1 as icon };
    }
    namespace info {
        const status_2: string;
        export { status_2 as status };
        const icon_2: string;
        export { icon_2 as icon };
    }
    namespace success {
        const status_3: string;
        export { status_3 as status };
        const icon_3: string;
        export { icon_3 as icon };
    }
}
/**
 * ModalHeader
 * @type {React.FC<PropTypes.InferProps<typeof modalHeaderPropTypes>>}
 */
export const ModalHeader: React.FC<PropTypes.InferProps<typeof modalHeaderPropTypes>>;
import React from "react";
import PropTypes from "prop-types";
declare namespace modalHeaderPropTypes {
    export const contentLayout: PropTypes.Requireable<NonNullable<PropTypes.InferProps<React.WeakValidationMap<import("../../../layouts/Layouts.commons").LayoutShape>> | PropTypes.InferProps<{
        component: PropTypes.Validator<string>;
        componentProps: PropTypes.Requireable<object>;
    }> | null | undefined>>;
    export const titleLayout: PropTypes.Requireable<NonNullable<PropTypes.InferProps<React.WeakValidationMap<import("../../../layouts/Layouts.commons").LayoutShape>> | PropTypes.InferProps<{
        component: PropTypes.Validator<string>;
        componentProps: PropTypes.Requireable<object>;
    }> | null | undefined>>;
    const status_4: PropTypes.Requireable<string>;
    export { status_4 as status };
    export { IconPropType as icon };
    export { intlMessageShape as title };
    export { intlMessageShape as subtitle };
    export const onClose: PropTypes.Requireable<(...args: any[]) => any>;
    export const titleId: PropTypes.Requireable<string>;
    export { intlMessageShape as ariaLabel };
}
import { IconPropType } from "@jutro/prop-types/src/iconPropType";
import { intlMessageShape } from "@jutro/prop-types/src/intlMessageShape";
export {};
