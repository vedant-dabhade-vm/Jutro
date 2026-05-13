import React, { ReactElement } from 'react';
import type { IconProps as LegacyIconProps } from '../../widgets/Icon/Icon_DEPRECATED';
export type IconType = React.ComponentType | React.ReactElement | string;
/**
 * Helper component that renders the old Icon component if the type of the 'icon' prop is string,
 * otherwise renders the passed 'icon' component.
 * For use in components that need to support new as well as old Icon component.
 */
export declare const IconAdapter: ({ propName, ...props }: Omit<LegacyIconProps, "icon"> & {
    icon?: IconType | undefined;
    propName?: string | undefined;
}) => ReactElement | null;
