import React, { ReactNode } from 'react';
import { IntlMessageShape } from '@jutro/prop-types';
type RenderHeadingProps = {
    className?: (string | undefined)[];
    heading?: ReactNode;
    id: string;
    disabled?: boolean;
    active?: boolean;
    visible?: boolean;
    collapsible?: boolean;
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
    onKeyDown?: React.KeyboardEventHandler<HTMLButtonElement>;
    onFocus?: React.FocusEventHandler<HTMLButtonElement>;
    onWheel?: React.WheelEventHandler<HTMLButtonElement>;
    ref?: React.LegacyRef<HTMLButtonElement>;
};
export declare const getTabHeadingId: (id: string) => Record<string, string>;
type Tab = Omit<RenderHeadingProps, 'className' | 'heading' | 'onClick'> & {
    className?: string;
    heading?: IntlMessageShape | ReactNode;
};
export type TabBarProps = {
    /**
     * Callback for clicking on bar items
     */
    onHeadingClick?: React.MouseEventHandler<HTMLButtonElement>;
    /**
     * A set of tabs rendering metadata
     */
    tabs: Tab[];
    /**
     * Optional class name to apply to this component
     */
    className?: string;
    /**
     * Identifier of the region displaying the content of the selected tab
     */
    ariaControls?: string;
    /**
     * An optional label describing the purpose of the tablist
     */
    label?: string;
    id?: string;
};
/**
 * TabBar
 */
export declare const TabBar: React.FC<TabBarProps>;
export {};
