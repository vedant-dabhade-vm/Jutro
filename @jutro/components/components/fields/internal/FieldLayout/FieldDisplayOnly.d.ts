import React from 'react';
import type { FieldCommonCustomProps, FieldCommonProps } from './types';
/**
 * Component to render display only field layout
 * It is a separate component to make it easier to show/hide
 * specific features acroos all the component fields
 */
export declare const FieldDisplayOnly: React.ForwardRefExoticComponent<Pick<FieldCommonProps, "labelPosition"> & Pick<FieldCommonCustomProps, "classes"> & {
    label?: string | undefined;
    secondaryLabel?: string | undefined;
    displayOnlyValue?: string | undefined;
} & React.RefAttributes<HTMLDivElement>>;
