import type { DropdownOnChangeEvent } from '../types';
export type DropdownOnChangeEventCallback = <T>({ value, id, name, }: {
    value: T;
    id: string;
    name?: string;
}) => DropdownOnChangeEvent<T>;
export declare const makeDropdownOnChangeEventObject: DropdownOnChangeEventCallback;
