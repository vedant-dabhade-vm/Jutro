import type { InitSdkParamObject } from '@digitalsdk/internal';
import { Target } from '@digitalsdk/internal';
import type { InitSdkParamObjectJutro } from '..';
export declare const getInitSdkParamObject: ({ backendTarget, initSdkParamObjectJutro, }: {
    backendTarget: Target;
    initSdkParamObjectJutro?: InitSdkParamObjectJutro | undefined;
}) => InitSdkParamObject;
