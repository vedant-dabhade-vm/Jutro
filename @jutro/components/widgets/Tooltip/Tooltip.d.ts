import React from 'react';
import { TippyProps } from '@tippyjs/react';
import { PlacementOptions } from '@jutro/prop-types';
import 'tippy.js/dist/tippy.css';
export type TooltipProps = TippyProps & {
    /**
     * Used to identify the component, referenced to find it in the document tree
     * @deprecated since v10.4.0 Please do not use id prop. It will be removed in the future
     */
    id?: string;
    /**
     * If true, the tooltip follows the user's mouse cursor
     */
    followCursor?: boolean;
    /**
     * Positions of the tooltip relative to its reference element
     */
    placement?: PlacementOptions;
    /**
     * The events (each separated by a space) which cause the tooltip to appear
     */
    trigger?: string;
    /**
     * Duration of the CSS transition animation in ms
     */
    duration?: number | [number, number];
    /**
     *  If true, the tooltip disappears if a mousedown event is triggered outside of it
     */
    hideOnClick?: 'toggle' | boolean;
    /**
     * The type of the transition animation
     * @deprecated since v10.4.0 Please do not use animation prop. It will be removed in the future. It has no impact on the Tooltip component, because it's value is hardcoded in code
     */
    animation?: string;
    /**
     * Delay in ms between the trigger event and the tooltip appearing or disappearing
     */
    delay?: number | [number, number];
    /**
     * Ensures the tooltip stays stuck to its reference element if it moves around or changes size
     */
    sticky?: boolean | 'reference' | 'popper';
    /**
     * Determines the order of flipping, i.e., which placements to prefer if a certain placement cannot be used
     */
    flipBehavior?: Array<'right' | 'bottom' | 'top' | 'left'>;
    /**
     * Displays the tooltip when the page is loaded
     */
    showOnInit?: boolean;
    /**
     * Allows to specify tooltip trigger element
     */
    children?: React.ReactElement<any>;
    /**
     * Allows to specify content of the Tooltip message
     */
    content?: React.ReactNode;
};
/**
 * Adds a tooltip to the parent component.
 */
export declare const Tooltip: React.FC<TooltipProps>;
