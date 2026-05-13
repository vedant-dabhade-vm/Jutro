import React from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import type { TransitionProps } from 'react-transition-group/Transition';
type CollapseProps = Partial<Pick<TransitionProps, 'timeout' | 'onEnter' | 'onEntering' | 'onEntered' | 'onExit' | 'onExiting' | 'onExited' | 'mountOnEnter' | 'unmountOnExit'>> & {
    /**
     * Used to identify the component
     */
    id?: string;
    /**
     * If true, component will expand, if false component will collapse
     */
    isOpen?: boolean;
    /**
     * Width/height of the component in collapsed state
     */
    collapsedSize?: number | string;
    /**
     * If true, transition orientation will be horizontal (width will be transitioned)
     * If false, it will be vertical (height will be transitioned)
     */
    isHorizontal?: boolean;
    /**
     * If true, absolute positioning will be used and element will expand over page content
     * If false, content will be squeezed
     */
    expandOverContent?: boolean;
    /**
     * When collapse expands within document flow (that is, expandOverContent is set to false) direction of expansion is determined by container.
     * However, when we use absolute positioning it always expands right/bottom.
     * If this prop is true, collapse will expand reverse direction (for example in right side bar with expandOverContent set to true).
     * NOTE: it only takes effect when expandOverContent and isHorizontal are true.
     */
    isReversed?: boolean;
    /**
     * Expanding/collapsing element
     */
    children: ReactNode;
    /**
     * CSS classname applied to root element
     */
    className?: string;
    /**
     * CSS classname applied to root transition element
     */
    outerContentWrapperClassName?: string;
    /**
     * CSS classname applied to element that wraps children
     */
    contentWrapperClassName?: string;
    /**
     * allow inner content to overflow container
     */
    allowOverflowContent?: boolean;
} & HTMLAttributes<HTMLElement>;
export declare const Collapse: React.FC<CollapseProps>;
export {};
