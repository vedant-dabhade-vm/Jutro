/// <reference types="react" />
import PropTypes from 'prop-types';
import { ThemeConfig } from '@jutro/theme';
import { DropdownSelectField } from '../../../internal/DropdownSelectField/DropdownSelectField';
export declare const omittedDropdownProps: readonly ["value", "defaultValue", "availableValues", "dataType", "autoTrim", "onValueChange", "model", "path", "validationMessages", "dataPath", "validator", "inputType"];
type OmittedDropdownPropsKeys = (typeof omittedDropdownProps)[number];
type InheritedDropdownPropTypes = Omit<PropTypes.InferProps<typeof DropdownSelectField.propTypes>, OmittedDropdownPropsKeys>;
type ThemeChooserOwnPropTypes = {
    availableThemes: ThemeConfig[];
    onThemeChange?: (themeConfig: ThemeConfig) => void;
    theme?: ThemeConfig;
    defaultTheme?: ThemeConfig;
    skipPropagation?: boolean;
};
export type ThemeChooserPropTypes = InheritedDropdownPropTypes & ThemeChooserOwnPropTypes;
export declare const themeChooserPropTypes: React.WeakValidationMap<ThemeChooserPropTypes>;
export declare const themeChooserDefaultProps: {
    availableThemes: never[];
    skipPropagation: boolean;
    label: string;
    id: string;
    availableValues?: never[] | undefined;
    placeholder?: {
        id: string;
        defaultMessage: string;
    } | undefined;
    dataType?: string | undefined;
    searchable?: boolean | undefined;
    autoTrim?: boolean | undefined;
    required?: boolean | undefined;
    schemaRequired?: boolean | undefined;
    readOnly?: boolean | undefined;
    disabled?: boolean | undefined;
    showErrors?: boolean | undefined;
    hideLabel?: boolean | undefined;
    showValidationIcon?: boolean | undefined;
    dataPath?: string | undefined;
    labelPosition?: string | undefined;
};
export declare const themeChooserStorybookPropNames: readonly ["id", "availableThemes", "onThemeChange", "className", "label", "theme", "skipPropagation"];
export type ThemeChooserStorybookPropsType = Pick<ThemeChooserPropTypes, (typeof themeChooserStorybookPropNames)[number]>;
export {};
