import React from 'react';
import { ChildrenProp } from '../types';
type OptionRenderPropState = {
    selected: boolean;
    disabled: boolean;
    active: boolean;
};
type ListboxGenericOptionProps<TValue> = {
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
};
export declare const ListboxGenericOption: <TValue extends unknown>(props: ListboxGenericOptionProps<TValue>) => React.ReactElement | null;
export {};
