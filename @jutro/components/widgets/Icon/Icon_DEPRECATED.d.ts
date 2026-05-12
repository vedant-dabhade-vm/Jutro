import React from 'react';
import type { ComponentPropsWithRef } from 'react';
import type { BreakpointConsumerProps } from '@jutro/layout';
import type { WithNoDeprecationWarning } from '@jutro/platform';
type IconBaseProps = {
    /**
     * CSS class name for this component
     */
    className?: string;
    /**
     * icon name to be used
     */
    icon: string;
    /**
     * Determines the size of icon
     */
    size?: IconSizes;
    /**
     * Determines the color (HEX code) of icon
     * @deprecated since 10.1.0
     */
    color?: string;
    /**
     * Tag used to render icon
     * @deprecated tag will be selected internally based on icon type/a11y etc. it's not safe to pass it from outside
     */
    tag?: React.ElementType | string;
    /**
     * Set of custom props, specific to a particular tag being used
     * @deprecated since 10.1.0
     */
    _rest?: Record<string, unknown>;
};
export declare const iconSizes: readonly ["small", "medium", "large"];
export type IconSizes = (typeof iconSizes)[number];
export type IconProps = ComponentPropsWithRef<'svg'> & BreakpointConsumerProps<IconBaseProps>;
/**
 * @deprecated since 10.9.0
 */
export declare const Icon: React.FC<WithNoDeprecationWarning<IconProps>>;
export {};
