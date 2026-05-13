import React, { type ComponentPropsWithRef } from 'react';
export declare const iconSizes: readonly ["small", "medium", "large"];
export type IconSizes = (typeof iconSizes)[number];
export type IconProps = ComponentPropsWithRef<'svg'> & {
    /**
     * Additional CSS class to be used
     */
    className?: string;
    /**
     * Determines the size of icon
     *
     * @default 'large'
     */
    size?: IconSizes;
    /**
     * Contents of the SVG icon as React elements, without <svg> tag
     */
    children?: React.ReactNode;
};
