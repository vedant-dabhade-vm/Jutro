import { DeviceType } from '../types';
import type { BreakpointConsumerProps, BreakpointConsumerPropsWithoutDeviceProps } from './breakpoint.utils';
export type BreakpointUtils<T, P extends BreakpointConsumerPropsWithoutDeviceProps<T>> = {
    breakpointProps: P;
    applyBreakpoint: (componentProps: BreakpointConsumerProps<T>) => P;
    breakpoint: DeviceType;
};
interface UseBreakpoint {
    <T>(props: BreakpointConsumerProps<T>): BreakpointUtils<T, BreakpointConsumerPropsWithoutDeviceProps<T>>;
}
/**
 * Applies breakpoint to component
 */
export declare const useBreakpoint: UseBreakpoint;
export {};
