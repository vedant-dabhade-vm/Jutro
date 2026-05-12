export function FormContainer({ callbackMap, children, data, onDataChange, onValidationChange, showErrors, readOnly, disabled, displayOnly, }: {
    callbackMap: any;
    children: any;
    data: any;
    onDataChange: any;
    onValidationChange: any;
    showErrors: any;
    readOnly: any;
    disabled: any;
    displayOnly: any;
}): React.JSX.Element;
export namespace FormContainer {
    namespace propTypes {
        const callbackMap: PropTypes.Requireable<{
            [x: string]: (...args: any[]) => any;
        }>;
        const data: PropTypes.Requireable<object>;
        const onDataChange: PropTypes.Requireable<(...args: any[]) => any>;
        const onValidationChange: PropTypes.Requireable<(...args: any[]) => any>;
        const showErrors: PropTypes.Requireable<boolean>;
        const readOnly: PropTypes.Requireable<boolean>;
        const disabled: PropTypes.Requireable<boolean>;
        const displayOnly: PropTypes.Requireable<boolean>;
    }
}
import React from "react";
import PropTypes from "prop-types";
