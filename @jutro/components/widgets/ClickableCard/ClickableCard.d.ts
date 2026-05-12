import React from 'react';
import type { MouseEvent, ReactNode } from 'react';
export type ClickableCardProps = {
    /**
     * A unique ID of this component
     */
    id?: string;
    /**
     * CSS class name for this component
     */
    className?: string;
    /**
     * Card's content
     */
    children?: ReactNode;
    /**
     * Card's click handler
     */
    onClick?: (evt: MouseEvent<HTMLButtonElement>) => void;
    /**
     * If true, the entire Card component is disabled
     */
    disabled?: boolean;
};
/**
 * ClickableCard
 */
export declare const ClickableCard: React.FC<ClickableCardProps>;
