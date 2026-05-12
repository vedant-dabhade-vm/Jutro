import React from 'react';
type KeyPressHandler = (event: React.KeyboardEvent, isKeyPressed: boolean) => void;
/**
 * Helper hook to enable easier keyboard events handling
 * @param  ref ref to the node, which should serve as a scope for the event
 * @param targetKeys names of the keys, pressing of which should be tracked
 * @param callback callback to handle keydown/keyup events
 */
export declare function useKeyPress<T extends HTMLElement>(ref: React.MutableRefObject<T | null>, targetKeys: Array<string>, callback: KeyPressHandler): void;
export {};
