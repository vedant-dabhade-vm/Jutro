/**
 * Class renders messages for `FieldComponent`.
 * Validation messages are expected to be translated before they are passed.
 */
export class OldFieldMessage extends React.PureComponent<any, any, any> {
    static propTypes: {
        /**
         * Component unique identifier
         */
        id: PropTypes.Validator<string>;
        /**
         * Error message to display
         */
        errorMessage: PropTypes.Requireable<NonNullable<import("@jutro/prop-types").IntlMessageShape | ((...args: any[]) => any) | null | undefined>>;
        /**
         * Success message to display
         */
        successMessage: PropTypes.Requireable<NonNullable<import("@jutro/prop-types").IntlMessageShape | ((...args: any[]) => any) | null | undefined>>;
        /**
         * The function used to translate strings
         */
        translator: PropTypes.Requireable<(...args: any[]) => any>;
    };
    constructor(props: any);
    constructor(props: any, context: any);
    render(): React.JSX.Element;
}
import React from "react";
import PropTypes from "prop-types";
