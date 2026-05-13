import React from 'react';
import type { ButtonProps } from './types';
export declare const BUTTON_VARIANTS: readonly ["primary", "secondary", "tertiary", "neutral", "inverse"];
export declare const BUTTON_SIZES: readonly ["small", "medium"];
export declare const ICON_POSITION: readonly ["left", "right"];
export declare const Button: React.ForwardRefExoticComponent<Omit<ButtonProps, "ref"> & React.RefAttributes<HTMLButtonElement>>;
