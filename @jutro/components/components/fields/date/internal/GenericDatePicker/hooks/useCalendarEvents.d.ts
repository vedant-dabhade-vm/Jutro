export type UseCalendarEventsParams = {
    trigger: HTMLDivElement | null;
    focusFallback: HTMLButtonElement | null;
    container: HTMLDivElement | null;
    isVisible?: boolean;
    onVisibilityChange: (isOpen?: boolean) => void;
};
type UseCalendarEventsSignature = (params: UseCalendarEventsParams) => void;
/**
 * Attach events to document/window when isVisible is true and detach when isVisible is false:
 *
 * 'mousedown' - Call onVisibilityChange when clicked elements are outside trigger or container refs.
 * 'keydown' - Call onVisibilityChange when Escape is pressed. Bring focus back to trigger input.
 * 'focusin' - Call onVisibilityChange when focused element is outside trigger or container refs.
 * 'blur' - Attached to window. Call onVisibilityChange when the window loses focus.
 */
export declare const useCalendarEvents: UseCalendarEventsSignature;
export {};
