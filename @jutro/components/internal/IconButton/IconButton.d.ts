import React from 'react';
import type { ComponentPropsWithRef, KeyboardEvent, MouseEvent } from 'react';
import type { BreakpointConsumerProps } from '@jutro/layout';
import { placementOptions } from '@jutro/prop-types';
import type { IntlMessageShape, TooltipBaseShape } from '@jutro/prop-types';
import { IconType } from '../Icon/IconAdapter';
type IconButtonBaseProps = {
    /**
     * Icon component or icon name, for instance SearchIcon or `gw-search`
     * Note: icon name passed as a string is deprecated
     */
    icon: IconType;
    /**
     * The color of the icon
     */
    iconColor?: IconButtonColors;
    /**
     * If `true`, this button is disabled
     */
    disabled?: boolean;
    /**
     * Used to identify this component
     */
    id?: string;
    /**
     * Additional class names for the component
     */
    className?: string;
    /**
     * Additional class names for icon
     */
    iconClassName?: string;
    /**
     * On click handler
     */
    onClick?: (evt: MouseEvent<HTMLButtonElement>) => void;
    /**
     *  On mouse down handler
     */
    onMouseDown?: (evt: MouseEvent<HTMLButtonElement>) => void;
    /**
     * On key down handler
     */
    onKeyDown?: (evt: KeyboardEvent<HTMLButtonElement>) => void;
    /**
     *  On key press handler
     */
    onKeyPress?: (evt: KeyboardEvent<HTMLButtonElement>) => void;
    /**
     * IconButton tooltip
     */
    tooltip?: TooltipBaseShape & {
        placement?: (typeof placementOptions)[number];
    };
    /**
     * Aria label text
     */
    ariaLabel?: IntlMessageShape;
    /**
     * Data attribute that specifies the data-testid used in testing.
     * If not provided, the data attribute is set to id.
     */
    testId?: string;
};
export type IconButtonColors = 'light' | 'neutral' | 'dark';
export type IconButtonProps = ComponentPropsWithRef<'button'> & BreakpointConsumerProps<IconButtonBaseProps>;
export declare const availableIconColors: IconButtonColors[];
export declare const IconButton: React.FC<IconButtonProps>;
export {};
