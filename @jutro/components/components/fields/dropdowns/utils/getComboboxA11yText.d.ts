import type { Translator } from '@jutro/locale';
import type { SelectValue } from '../types';
type getComboboxA11yTextProps<TValue> = {
    numberOfOptions?: number;
    activeOption?: TValue | TValue[] | null;
    value: TValue | TValue[] | null;
    searchString: string | null;
    translator: Translator;
};
export declare const getComboboxA11yText: <TValue extends SelectValue>({ numberOfOptions, activeOption, value, searchString, translator, }: getComboboxA11yTextProps<TValue>) => string;
export {};
