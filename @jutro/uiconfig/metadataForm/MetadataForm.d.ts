export default MetadataForm;
/**
 * MetadataForm
 *
 * @param {PropTypes.InferProps<typeof MetadataForm.propTypes>} props
 */
declare function MetadataForm(props: PropTypes.InferProps<typeof MetadataForm.propTypes>): React.JSX.Element;
declare namespace MetadataForm {
    const displayName: string;
    namespace defaultProps {
        const isUsingNewValidation: boolean;
    }
    namespace propTypes {
        export const callbackMap: PropTypes.Requireable<{
            [x: string]: (...args: any[]) => any;
        }>;
        export const classNameMap: PropTypes.Requireable<{
            [x: string]: string;
        }>;
        export const componentMap: PropTypes.Requireable<{
            [x: string]: NonNullable<PropTypes.ReactComponentLike>;
        }>;
        export const data: PropTypes.Requireable<object>;
        export const onDataChange: PropTypes.Requireable<(...args: any[]) => any>;
        export const onValidationChange: PropTypes.Requireable<(...args: any[]) => any>;
        export const formRules: PropTypes.Validator<any>;
        export const overrideProps: PropTypes.Requireable<object>;
        export const resolveValidation: PropTypes.Requireable<(...args: any[]) => any>;
        export const resolveDataProps: PropTypes.Requireable<(...args: any[]) => any>;
        export const parentPath: PropTypes.Requireable<string>;
        export const resolveValue: PropTypes.Requireable<(...args: any[]) => any>;
        export const showErrors: PropTypes.Requireable<boolean>;
        export const showOptional: PropTypes.Requireable<boolean>;
        export const showRequired: PropTypes.Requireable<boolean>;
        export const formPath: PropTypes.Validator<any>;
        export const uiProps: PropTypes.Validator<object>;
        export const formInvalidMessage: PropTypes.Validator<any>;
        export const formWarningMessage: PropTypes.Validator<any>;
        const isUsingNewValidation_1: PropTypes.Validator<any>;
        export { isUsingNewValidation_1 as isUsingNewValidation };
        export const validateOnlyVisibleFields: PropTypes.Requireable<boolean>;
    }
}
import PropTypes from "prop-types";
import React from "react";
