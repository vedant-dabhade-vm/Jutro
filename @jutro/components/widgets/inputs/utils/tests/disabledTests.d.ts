import { DescribeMeta, TestFn } from '../types';
export declare const disabledTests: <Props extends import("../../FieldComponent/types").FieldComponentProps>(testFn: TestFn, meta: DescribeMeta<Props>, additionalTests?: ((meta: DescribeMeta<Props>) => Record<string, () => void>) | undefined, mockConfigProperties?: string[]) => void;
