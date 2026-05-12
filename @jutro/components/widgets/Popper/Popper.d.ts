import React, { FunctionComponent } from 'react';
import { PopperProps as OriginalPopperProps, usePopper } from 'react-popper';
export type PopperProps = {
    /**
     * Controls whether container should be hidden
     */
    isOpen: boolean;
    /**
     * Reference element for Popper.
     * Popper will be positioned based on this element position.
     */
    triggerElement?: Element;
    /**
     * Node to be rendered inside Popper
     */
    children: React.ReactNode;
    /**
     * Defines where container should show up
     */
    placement?: OriginalPopperProps<unknown>['placement'];
    /**
     * Additional options passed as third argument to usePopper hook
     * List of options with descriptions: https://popper.js.org/docs/v2/constructors/#options
     */
    popperOptions?: Parameters<typeof usePopper>[2];
    /**
     * Optional callback that's supposed to be triggered when container gets closed
     */
    onClose?: () => void;
    /**
     * If true, Popper will not be rendered inside React Portal.
     * Rendering Popper in React Portal is helpful if want to position a tooltip inside
     * an overflow: hidden container that you want to make overflow.
     */
    noPortal?: boolean;
    /**
     * React Portal target element, preferably one of the top-level DOM elements.
     * Must be unique, defaults to body element.
     */
    portalTargetElement?: HTMLElement;
};
export declare const Popper: FunctionComponent<PopperProps>;
