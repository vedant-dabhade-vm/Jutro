import React from 'react';
export declare const InlineLabel: React.MemoExoticComponent<React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLElement> & {
    /**
     * Icon that's supposed to be attached
     */
    icon?: React.ReactNode;
    /**
     * Flag indicating which side should the optional icon take
     */
    iconPosition?: string | undefined;
    /**
     * Tag used to wrap the label
     */
    tag?: string | React.ComponentClass<any, any> | React.FunctionComponent<any> | undefined;
    /**
     * Content to render
     */
    children: React.ReactNode | React.ReactNode[];
} & React.RefAttributes<unknown>>>;
