export function GenericSelectControlDropdownIndicator({ icon, className, hasValue, selectProps: { genericSelectStyles, isClearable, isLoading, noDeprecationWarnings, }, }: {
    icon: any;
    className: any;
    hasValue: any;
    selectProps: {
        genericSelectStyles: any;
        isClearable: any;
        isLoading: any;
        noDeprecationWarnings: any;
    };
}): React.JSX.Element | null;
export namespace GenericSelectControlDropdownIndicator {
    namespace propTypes {
        export { IconPropType as icon };
        export const className: PropTypes.Requireable<string>;
        export const selectProps: PropTypes.Requireable<PropTypes.InferProps<{
            /**
             * Current selected value
             */
            value: PropTypes.Requireable<any>;
            /**
             * Map with custom styles for the generic select
             */
            customStyles: PropTypes.Requireable<object>;
            /**
             * Indicates whether the generic select is clearable
             */
            isClearable: PropTypes.Requireable<boolean>;
            /**
             * Indicates whether the generic select is in a "loading" state
             */
            isLoading: PropTypes.Requireable<boolean>;
        }>>;
    }
    namespace defaultProps {
        export { ExpandMoreIcon as icon };
    }
}
import React from "react";
import { IconPropType } from "@jutro/prop-types/src/iconPropType";
import PropTypes from "prop-types";
import { ExpandMoreIcon } from "@jutro/icons/src/generated";
