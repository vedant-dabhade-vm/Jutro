import React from 'react';
import type { JSXElementConstructor } from 'react';
import type { ReactDatePickerProps } from 'react-datepicker';
import type { IntlMessageShape } from '@jutro/prop-types';
type ReactDatePickerCustomHeader = Parameters<NonNullable<ReactDatePickerProps['renderCustomHeader']>>;
export type NavigationButtonProps = {
    label?: IntlMessageShape;
    disabled?: boolean;
    onClick?: () => void;
    className?: string;
};
export type CustomHeaderProps = ReactDatePickerCustomHeader[0] & {
    PrevButtonComponent: JSXElementConstructor<NavigationButtonProps>;
    NextButtonComponent: JSXElementConstructor<NavigationButtonProps>;
};
export declare const PrevButton: React.FC<NavigationButtonProps>;
export declare const NextButton: React.FC<NavigationButtonProps>;
export {};
