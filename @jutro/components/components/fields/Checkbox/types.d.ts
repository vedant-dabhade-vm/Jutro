import React from 'react';
import type { InputHTMLAttributes } from 'react';
import type { IconType } from '../../../internal/Icon/IconAdapter';
import type { UseFieldCommonProps } from '../internal/FieldLayout/types';
import type { AttributesProps, FieldOnChangeProp } from '../internal/InputGeneric/types';
type CheckboxOwnProps = {
    /**
     * Initial checked of checkbox. If true, checkbox is checked, if false it is unchecked.
     * If `checked` prop is specified along with this prop, this prop is discarded.
     * @default false
     */
    initialChecked?: boolean;
    /**
     * Icon component or icon name, for instance SearchIcon or `gw-search`
     * Note: icon name passed as a string is deprecated
     * @default CheckIcon from @jutro/icons
     */
    icon?: IconType;
    /**
     * State of checkbox. If true, checkbox is checked, if false it is unchecked.
     * Takes precedence over initialChecked.
     * If this prop is passed, component works in controlled mode and its value
     * will change only if this prop changes.
     */
    checked?: boolean;
    /**
     * onChange callback. Gets event as first argument and parsed input value as a second argument
     */
    onChange?: FieldOnChangeProp<React.ChangeEvent<HTMLInputElement>, boolean>;
};
type CheckboxAttributesProps = Pick<AttributesProps, 'className'>;
type OverriddenProps = keyof CheckboxOwnProps | keyof CheckboxAttributesProps | 'type';
type CheckboxNativeProps = Omit<InputHTMLAttributes<HTMLInputElement>, OverriddenProps>;
export type CheckboxProps = Omit<UseFieldCommonProps<CheckboxOwnProps & CheckboxAttributesProps & CheckboxNativeProps>, 'labelPosition' | 'readOnly' | 'secondaryLabel'>;
export {};
