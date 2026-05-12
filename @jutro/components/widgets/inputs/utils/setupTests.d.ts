import { DescribeMeta, Meta, TestFn } from './types';
export declare const setupTests: <Props extends import("../FieldComponent/types").FieldComponentProps>(meta: Meta<Props>) => {
    testFn: TestFn;
    describeMeta: DescribeMeta<Props>;
};
