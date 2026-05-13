import React from 'react';
import type { IconButtonColors } from '../../internal/IconButton/IconButton';
export type CloseToastButtonProps = {
    closeToast?: (event: React.MouseEvent | React.KeyboardEvent) => void;
    iconColor?: IconButtonColors;
    className?: string;
    setFocus?: boolean;
};
export declare const CloseToastButton: React.FC<CloseToastButtonProps>;
