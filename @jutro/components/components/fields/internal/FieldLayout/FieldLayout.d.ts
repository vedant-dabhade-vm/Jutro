import React from 'react';
import { FieldLayoutInputProps, FieldLayoutProps } from './types';
export declare const FieldLayout: React.FC<FieldLayoutProps> & {
    Label: React.FC<FieldLayoutProps & {
        /**
         * If set to true, will render margins specific to readonly field
         */
        displayOnly?: boolean;
    }>;
    Input: React.FC<FieldLayoutInputProps & {
        ref?: React.ForwardedRef<HTMLDivElement>;
    }>;
    Messages: React.FC<FieldLayoutProps>;
};
