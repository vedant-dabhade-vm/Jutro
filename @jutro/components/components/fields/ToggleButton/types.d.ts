import type { InputHTMLAttributes } from 'react';
import type { LabelProps } from '../internal/FieldLabel/types';
import type { AttributesProps } from '../internal/InputGeneric/types';
type ToggleButtonAttributesProps = Pick<AttributesProps, 'className'>;
type ToggleButtonLabelProps = Pick<LabelProps, 'label'>;
type ToggleButtonOwnProps = {
    /**
     * Value of the ToggleButton.
     */
    value: string;
};
type OmittedNativeProps = 'type' | 'readOnly' | 'disabled' | 'checked' | 'required';
type OverriddenProps = keyof ToggleButtonAttributesProps | keyof ToggleButtonLabelProps | keyof ToggleButtonOwnProps;
type ToggleButtonNativeProps = Omit<InputHTMLAttributes<HTMLInputElement>, OverriddenProps | OmittedNativeProps>;
export type ToggleButtonProps = ToggleButtonOwnProps & ToggleButtonAttributesProps & ToggleButtonLabelProps & ToggleButtonNativeProps;
export {};
