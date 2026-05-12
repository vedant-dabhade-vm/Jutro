import { JSX } from 'react';
import type { ChildrenProp } from '../types';
interface ComboboxRenderPropState<T> {
    open: boolean;
    activeOption: T;
    disabled: boolean;
    value: T;
}
type ComboboxGenericProps<TType, TActualType> = {
    children?: ChildrenProp<ComboboxRenderPropState<TType>>;
    value?: TType;
    onChange?(value: TType): void;
    by?: (keyof TActualType & string) | ((a: TActualType, z: TActualType) => boolean);
    disabled?: boolean;
    multiple?: boolean;
};
export declare const ComboboxGeneric: <TType, TActualType>(props: ComboboxGenericProps<TType, TActualType>) => JSX.Element;
export {};
