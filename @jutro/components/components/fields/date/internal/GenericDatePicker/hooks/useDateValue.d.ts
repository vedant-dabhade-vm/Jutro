import type { Dispatch, SetStateAction } from 'react';
import type { DateValue } from '../../../types';
export type UseDateValueResult<T> = [
    value: T | null,
    setValue: Dispatch<SetStateAction<T | null>>
];
/**
 * Internal date value state.
 */
export declare function useDateValue<T = DateValue>(originValue?: T, initialOriginValue?: NonNullable<T>): UseDateValueResult<T>;
