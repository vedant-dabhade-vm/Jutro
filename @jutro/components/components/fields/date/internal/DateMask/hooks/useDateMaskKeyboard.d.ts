/// <reference types="react" />
type KeyboardEvent = React.KeyboardEvent<HTMLInputElement>;
export type UseDateMaskKeyboardCallbacks = {
    onKeyPress?: (event: KeyboardEvent) => void;
    onBackspace?: (event: KeyboardEvent) => void;
    onDelete?: (event: KeyboardEvent) => void;
    onNavigateLeft?: (event: KeyboardEvent) => void;
    onNavigateRight?: (event: KeyboardEvent) => void;
};
export type UseDateMaskNavigationSignature = (callbacks: UseDateMaskKeyboardCallbacks) => (event: React.KeyboardEvent<HTMLInputElement>) => void;
/**
 * Helper function for handling keyboard events related to date masks.
 *
 * callbacks.onKeyPress - callback function for handling key press event.
 * callbacks.onBackspace - callback function for handling backspace key event.
 * callbacks.onDelete - callback function for handling delete key event.
 * callbacks.onNavigateLeft - callback function for handling left arrow key event.
 * callbacks.onNavigateRight - callback function for handling right arrow key event.
 *
 * Returns the event handler function for keyboard events related to date masks.
 */
export declare const useDateMaskKeyboard: UseDateMaskNavigationSignature;
export {};
