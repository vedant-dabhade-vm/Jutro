import React from 'react';
import type { IconType } from '../../../internal/Icon/IconAdapter';
import type { IconProps } from '../../Icon/Icon_DEPRECATED';
export type LoadingIconProps = Omit<IconProps, 'icon' | 'ref'> & {
    /**
     * Icon component or icon name, for instance SearchIcon or `gw-search`
     * Note: icon name passed as a string is deprecated
     */
    icon?: IconType;
};
export declare const LoadingIcon: React.FC<LoadingIconProps>;
