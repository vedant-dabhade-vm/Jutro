/**
 * Class renders messages for `FieldComponent`.
 * Validation messages are expected to be translated before they are passed.
 */
export class FieldMessage extends React.PureComponent<any, any, any> {
    static propTypes: {
        /**
         * Component unique identifier
         */
        id: PropTypes.Validator<string>;
        /**
         * Error message to display
         */
        errorMessage: PropTypes.Requireable<NonNullable<string | import("@jutro/prop-types").ValidationMessageShapeType | (string | import("@jutro/prop-types").ValidationMessageShapeType | null | undefined)[] | null | undefined>>;
        /**
         * Field label
         */
        label: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
        /**
         * The function used to translate strings
         */
        translator: PropTypes.Requireable<(...args: any[]) => any>;
        /**
         * If true, the field is focused
         */
        isFocused: PropTypes.Requireable<boolean>;
    };
    constructor(props: any);
    constructor(props: any, context: any);
    render(): React.JSX.Element;
}
import React from "react";
import PropTypes from "prop-types";
