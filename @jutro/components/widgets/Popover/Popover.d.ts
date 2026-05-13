import React, { JSX } from 'react';
import { PopperProps } from '../Popper/Popper';
export type PopoverProps = {
    /**
     * Used to identify this component.
     */
    id?: string;
    /**
     * CSS class name for this component
     */
    className?: string;
    /**
     * Notification popover content or renderProp to render this content
     */
    children?: React.ReactNode | ((closePopover: () => void) => JSX.Element);
    /**
     * Function to render a trigger element. The trigger element takes three arguments:
     * - An onClick callback function
     * - An object of props for the component
     * - A boolean variable to control the state of visibility, like `isVisible`
     */
    renderTrigger: (toggle: () => void, ref: React.RefObject<HTMLElement>, hasShownPopover: boolean) => JSX.Element;
    /**
     * Popover alignment (relative to trigger element)
     */
    align?: PopperProps['placement'];
    /**
     * If true, the popover flips when it is about to overflow the visible area
     */
    isFlipEnabled?: boolean;
    /**
     *  Function called when the notification disappears
     */
    onClosed?: () => void;
};
/**
 * Popover
 */
export declare const Popover: React.FC<PopoverProps>;
