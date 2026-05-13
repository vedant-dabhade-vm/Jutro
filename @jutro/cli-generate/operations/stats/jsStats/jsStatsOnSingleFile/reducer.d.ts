import { ActionReturnType } from '@jutro/types-cli';
declare const reducer: (base: {
    readonly type?: string | undefined;
    readonly payload?: string | {
        readonly [x: string]: unknown;
    } | {
        readonly component: string;
        readonly props?: readonly {
            readonly [x: string]: unknown;
        }[] | undefined;
        readonly componentProps?: {
            readonly [x: string]: unknown;
        } | undefined;
        readonly children?: {
            readonly [x: string]: unknown;
        } | undefined;
    } | undefined;
}, state?: any) => ActionReturnType;
export { reducer };
