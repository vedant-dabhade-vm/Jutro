import type { HTMLAttributes } from 'react';
export type DisplayValueProps = HTMLAttributes<HTMLSpanElement> & {
    /**
     * Text value to render for display-only mode. If not provided, renders `-` symbol. If you need to render a different placeholder, just use `??` operator to provide it as a value.
     */
    value?: string;
};
