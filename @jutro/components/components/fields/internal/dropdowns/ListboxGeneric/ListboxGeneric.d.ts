import { JSX } from 'react';
import { ChildrenProp } from '../types';
interface ListboxRenderPropState<T> {
    open: boolean;
    disabled: boolean;
    value: T;
}
type ListboxGenericProps<TType, TActualType> = {
    children?: ChildrenProp<ListboxRenderPropState<TType>>;
    value?: TType;
    onChange?(value: TType): void;
    by?: (keyof TActualType & string) | ((a: TActualType, z: TActualType) => boolean);
    disabled?: boolean;
    multiple?: boolean;
};
export declare const ListboxGeneric: <TType, TActualType>({ children, ...props }: ListboxGenericProps<TType, TActualType>) => JSX.Element;
export {};
