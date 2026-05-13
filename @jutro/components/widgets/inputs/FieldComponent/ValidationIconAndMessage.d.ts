import React from 'react';
import type { IconType } from '../../../internal/Icon/IconAdapter';
type ValidationIconAndMessage = {
    message: string;
    iconWrapperClassName?: string;
    iconClassName?: string;
    icon: IconType;
    isFocused?: boolean;
    errorDetails?: string;
};
export declare const ValidationIconAndMessage: React.FC<ValidationIconAndMessage>;
export {};
