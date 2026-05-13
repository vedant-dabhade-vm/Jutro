import { SelectValue } from '../types';
type useAccessibleLabelProps = {
    label: string;
    secondaryLabel?: string;
    placeholder?: string;
    value: SelectValue | SelectValue[] | null;
};
export declare const useAccessibleLabel: ({ label, secondaryLabel, placeholder, value, }: useAccessibleLabelProps) => {
    accessibleLabel: string;
    internalLabel: string;
};
export {};
