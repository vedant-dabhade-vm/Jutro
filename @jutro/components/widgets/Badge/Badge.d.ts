import React from 'react';
import type { InfoLabelType } from '../InfoLabel/InfoLabel';
export type BadgeType = 'notification' | 'primary' | 'inverse' | 'neutral';
export type BadgeProps = {
    /**
     * The value of the Badge
     */
    value: number;
    /**
     * The maximum value for the badge
     * if value prop is greater than `maxValue`, then the Badge will display 'maxValue+'
     */
    maxValue?: number;
    /**
     * CSS class name for this component
     */
    className?: string;
    /**
     * Component unique identifier
     * @deprecated since v10.1.0
     */
    id?: string;
    /**
     * Phrase allowing to set custom flavor (notification, primary, inverse)
     */
    type?: BadgeType | InfoLabelType;
    /**
     * Used to describe the live region for assistive technologies (e.g., Unread Emails)
     */
    liveRegionContext?: string;
};
export declare const availableBadgeTypes: (BadgeType | InfoLabelType)[];
export declare const defaultBadgeType = "notification";
export declare const Badge: React.FC<BadgeProps>;
