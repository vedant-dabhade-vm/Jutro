import React from 'react';
/**
 * Higher-order function for creating a keyboard event handler (for accessibility).
 * Returns a simple adapter function that invokes a callback, e.g. one currently used
 * by the "onClick" event handler, if the given keys (default: Enter, Space) are pressed while
 * that component is in focus.
 *
 * @param {(evt: Event) => void} callback - The callback to be invoked.
 * @param {string[]} keys - The keys on which to invoke the callback (default: Enter, space)
 * @param {boolean} stopPropagation - [stopPropagation=false] calls evt.stopPropagation.
 * @returns {(event: KeyboardEvent) => void} - The keyboard event-handling function
 */
export declare const getKeyPressHandler: <T extends Element = Element>(callback: (evt: React.KeyboardEvent<T>) => unknown, keys?: string[], stopPropagation?: boolean) => (evt: React.KeyboardEvent<T>) => void;
