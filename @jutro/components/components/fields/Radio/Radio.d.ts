import React from 'react';
import { InputRef } from '../types';
export declare const Radio: React.ForwardRefExoticComponent<{
    className?: string | undefined;
    label: import("@jutro/prop-types").IntlMessageShape;
    tooltip?: import("@jutro/prop-types").FieldsTooltipShape | undefined;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "aria-readonly" | "readOnly" | keyof {
    className?: string | undefined;
    label: import("@jutro/prop-types").IntlMessageShape;
    tooltip?: import("@jutro/prop-types").FieldsTooltipShape | undefined;
}> & React.RefAttributes<InputRef>>;
