import React, { ReactNode } from 'react';
import { LayoutShape } from '@jutro/components';
type LayoutProps = {
    /**
     * Used to identify the component
     */
    id?: string;
    /**
     * children; preferably 'GridItem'; works with any child
     */
    children?: ReactNode;
    /**
     * Optional css class(es) to add to the grid tag
     */
    className?: string;
    /**
     * Optional props to override the default device layout
     */
    layout?: {
        /**
         * Optional props to override the default layout
         */
        desktop?: LayoutShape;
        /**
         * Optional props to override layout on tablet
         */
        tablet?: LayoutShape;
        /**
         * Optional props to override layout on phoneWide
         */
        phoneWide?: LayoutShape;
        /**
         * Optional props to override layout on phone
         */
        phone?: LayoutShape;
    };
};
export declare const Layout: React.FC<LayoutProps>;
export {};
