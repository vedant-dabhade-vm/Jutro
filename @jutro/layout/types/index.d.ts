export type BreakpointType = 'phone' | 'phoneWide' | 'tablet';
export type DeviceType = BreakpointType | 'desktop';
export type Breakpoints = Record<BreakpointType, number>;
