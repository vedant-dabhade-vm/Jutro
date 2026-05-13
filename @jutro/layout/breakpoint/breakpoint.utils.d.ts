import type { Breakpoints, BreakpointType, DeviceType } from '../types';
export type BreakpointConsumerProps<T> = T & Partial<Record<DeviceType, Partial<Nullable<T>>>>;
export type BreakpointConsumerPropsWithoutDeviceProps<T> = Omit<BreakpointConsumerProps<T>, BreakpointType>;
/**
 * Omits some props from both normal props and breakpoint props.
 * @example
 * For example, to remove someProp from ComponentX props to use in another component:
 * type ComponentXProps = BreakpointConsumerProps{someProp: any; otherProp: any}
 *
 * type ComponentYProps = BreakpointOmit<ComponentXProps, 'someProp'>
 */
export type BreakpointOmit<Props extends BreakpointConsumerProps<unknown>, Omitted extends string | number | symbol> = Omit<Props, Omitted | DeviceType> & Partial<{
    [Key in DeviceType]: Nullable<Omit<NonNullable<Props[Key]>, Omitted>>;
}>;
interface ExtendWithBreakpointValues {
    <T>(props: BreakpointConsumerProps<T>, breakpoint: DeviceType): BreakpointConsumerPropsWithoutDeviceProps<T>;
}
export declare const breakpointExtensions: Record<DeviceType, <T>(props: BreakpointConsumerProps<T>) => BreakpointConsumerProps<T>>;
export declare const extendWithBreakpointValues: ExtendWithBreakpointValues;
export declare const getBreakpointPxValue: (device: DeviceType, rootElement?: Element) => number | false;
export declare const getBreakpoints: (rootElement?: Element) => Breakpoints;
export declare const breakpoints: BreakpointType[];
export {};
