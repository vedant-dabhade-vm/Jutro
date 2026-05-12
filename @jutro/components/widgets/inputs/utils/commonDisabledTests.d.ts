import type { BaseProps, Meta } from './types';
type commonAccessibleDisabledTestsMeta<Props extends BaseProps> = Meta<Props> & {
    mockConfigProperties?: string[];
};
export declare const commonDisabledTests: <Props extends import("../FieldComponent/types").FieldComponentProps>(meta: commonAccessibleDisabledTestsMeta<Props>) => void;
export {};
