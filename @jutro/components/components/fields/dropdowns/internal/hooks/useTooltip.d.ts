import React from 'react';
type useTooltipProps<TValue> = {
    ref: React.RefObject<HTMLElement>;
    value?: TValue | null;
};
export declare const useTooltip: <TValue>({ ref, value, }: useTooltipProps<TValue>) => boolean;
export {};
