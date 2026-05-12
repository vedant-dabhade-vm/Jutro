import React from 'react';
import { CSSTransitionProps } from 'react-transition-group/CSSTransition';
type AnimationType = 'expand' | 'insert' | 'highlight' | 'reveal';
export type AnimationGroupProps = {
    /**
     * Optional animation name/alias
     */
    animation?: AnimationType;
    /**
     * Optional css class(es) to add to the grid element
     */
    className?: string;
    /**
     * Children, preferably 'Row'
     */
    children?: React.ReactNode;
} & CSSTransitionProps;
/**
 * Defines an Animation Group.
 * This wraps TransitionGroup/CSSTransition and provides support for animation aliases to define transition properties.
 * The animations are triggered when elements are added to or removed from the children of the animation group.
 * For the 'swap' type animations where you are replacing one element with another, each element requires a unique
 * 'key' to trigger the animation.
 *
 * Properties: {@link AnimationGroup.propTypes}
 *
 * @see https://github.com/reactjs/react-transition-group
 *
 * @example <AnimationGroup animation="reveal">{ children to animate }</AnimationGroup>
 */
export declare const AnimationGroup: React.FC<AnimationGroupProps>;
export {};
