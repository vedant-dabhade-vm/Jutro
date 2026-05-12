import React, { Component, JSX } from 'react';
import { extendWithBreakpointValues } from '../../breakpoint/breakpoint.utils';
import { Breakpoints, DeviceType } from '../../types';
type BreakpointTrackerProps = {
    delayMs?: number;
    children?: React.ReactNode;
};
interface BreakpointTrackerState {
    breakpoint: DeviceType;
}
export declare class BreakpointTracker extends Component<BreakpointTrackerProps, BreakpointTrackerState> {
    static propTypes: React.WeakValidationMap<BreakpointTrackerProps>;
    static defaultProps: {
        delayMs: number;
    };
    static applyBreakpointOverrides: typeof extendWithBreakpointValues;
    state: BreakpointTrackerState;
    breakpoints: Breakpoints;
    resizeTimer: number | null;
    componentDidMount(): void;
    componentWillUnmount(): void;
    /**
     * Gets devices breakpoints calculated in pixels.
     * If rootElement is not specified all relative units (em, %) rely on document.body.
     *
     * @param {object} [rootElement] - root DOM element for width calculation of relative units(em, %)
     * @returns {object}
     */
    static getBreakpoints: (rootElement?: Element | undefined) => Breakpoints;
    static getBreakpointPxValue: (device: DeviceType, rootElement?: Element | undefined) => number | false;
    getBreakpoint(): DeviceType;
    throttleResize: () => void;
    handleResize: () => void;
    render(): JSX.Element | null;
}
export {};
