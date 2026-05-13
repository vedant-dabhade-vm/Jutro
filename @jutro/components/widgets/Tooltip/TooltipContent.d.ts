import React from 'react';
import { TooltipBaseShape } from '@jutro/prop-types';
export type TooltipContentProps = TooltipBaseShape & {
    /**
     * Id for the tooltip content
     */
    id?: string;
    /**
     * Class to customize the component
     */
    className?: string;
    /**
     * Class to customize the title
     */
    titleClass?: string;
    /**
     * Class to customize the text
     */
    textClass?: string;
    /**
     * Class to customize the link
     */
    linkClass?: string;
};
/**
 * Content component that renders inside tooltip
 */
export declare const TooltipContent: React.FC<TooltipContentProps>;
