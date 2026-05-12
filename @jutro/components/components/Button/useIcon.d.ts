import React from 'react';
import type { ButtonProps } from './types';
export declare const useIcon: ({ icon, renderIcon: CustomIcon, className, }: {
    icon?: ButtonProps['icon'];
    renderIcon?: ButtonProps['renderIcon'];
    className?: string | undefined;
}) => React.ReactNode;
