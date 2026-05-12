import React from 'react';
import { DateValue, JutroDate } from '../../../types';
type Section = keyof JutroDate;
export type UseDateMaskClipboardOptions = {
    order: Array<Section>;
    separator?: string;
    onChange: (value: DateValue) => void;
};
export type UseDateMaskClipboardSignature = (options: UseDateMaskClipboardOptions) => (event: React.ClipboardEvent<HTMLInputElement>) => void;
/**
 * Handles the use of date mask in clipboard.
 *
 * options.order - the order of the date sections.
 * options.separator - the separator between the date sections.
 * options.onChange - onChange callback.
 *
 * Returns the event handler function that handles the use of date mask in clipboard.
 */
export declare const useDateMaskClipboard: UseDateMaskClipboardSignature;
export {};
