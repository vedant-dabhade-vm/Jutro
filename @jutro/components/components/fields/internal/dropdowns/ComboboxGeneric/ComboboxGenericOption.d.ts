import React from 'react';
import { ChildrenProp } from '../types';
type OptionRenderPropState = {
    selected: boolean;
    disabled: boolean;
    active: boolean;
};
type ComboboxGenericOptionProps<TValue> = {
    children: ChildrenProp<OptionRenderPropState>;
    /**
     * If null, renders placeholder
     */
    value: TValue | null;
    disabled?: boolean;
    /**
     * Determines whether option is a one of multiple choice type
     */
    isMulti?: boolean;
    className?: string;
    onClick?: (event: React.MouseEvent) => void;
};
export declare const ComboboxGenericOption: <TValue extends unknown>(props: ComboboxGenericOptionProps<TValue>) => React.ReactElement | null;
export {};
