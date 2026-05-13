import type { FieldsetHTMLAttributes } from 'react';
import type { UseFieldCommonProps } from '../internal/FieldLayout/types';
import type { AttributesProps } from '../internal/InputGeneric/types';
type CheckboxGroupAttributesProps = Omit<AttributesProps, 'placeholder'>;
type CheckboxGroupOwnProps = {
    /**
     * If true, checkboxes inside group are rendered horizontally.
     * @default false
     */
    horizontal?: boolean;
};
type OverriddenProps = keyof UseFieldCommonProps<object> | keyof CheckboxGroupAttributesProps;
type CheckboxGroupNativeProps = Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, OverriddenProps>;
export type CheckboxGroupProps = Omit<UseFieldCommonProps<CheckboxGroupAttributesProps & CheckboxGroupNativeProps & CheckboxGroupOwnProps>, 'readOnly'>;
export type CheckboxGroupContextType = {
    inGroup?: boolean;
    invalid?: boolean;
    describedBy?: string;
} & Pick<CheckboxGroupProps, 'disabled'>;
export {};
