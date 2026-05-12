import React, { ReactNode } from 'react';
import { LayoutShape } from '@jutro/components';
export type PageLayoutProps = {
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
         * Optional props to override default layout
         */
        desktop?: LayoutShape;
        /**
         * Optional props to override layout on tablet
         */
        tablet?: LayoutShape;
        /**
         * Optional props to override the layout on phoneWide
         */
        phoneWide?: LayoutShape;
        /**
         * Optional props to override layout on phone
         */
        phone?: LayoutShape;
    };
};
export declare const PageLayout: React.FC<PageLayoutProps>;
