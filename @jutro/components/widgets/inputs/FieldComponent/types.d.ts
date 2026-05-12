import React from 'react';
import type { InferProps } from 'prop-types';
import { FieldComponent } from './FieldComponent_DEPRECATED';
import { FieldIcon } from './FieldIcon_DEPRECATED';
/**
 * Shared field component props
 */
export type FieldComponentProps = InferProps<typeof FieldComponent.propTypes>;
/**
 * Type of second argument passed to onValueChange callback
 */
export type OnValueChangePathOrModelArgType = FieldComponentProps['path'] | FieldComponentProps['model'];
/**
 * Type of third argument passed to onValueChange callback
 */
export type OnValueChangeInfoArgType<ComponentValueType> = {
    fieldUniqueId?: string;
    label?: string;
    beforeValue?: ComponentValueType;
    dataPath?: FieldComponentProps['dataPath'];
};
/**
 * Type of FieldComponent onValueChange callback
 */
export type OnValueChangeType<ComponentValueType> = (value: ComponentValueType, pathOrModel?: OnValueChangePathOrModelArgType, componentInfoObject?: OnValueChangeInfoArgType<ComponentValueType>) => unknown;
/**
 * Icon-rendering related props
 */
export type FieldIconProps = React.ComponentPropsWithoutRef<typeof FieldIcon>;
