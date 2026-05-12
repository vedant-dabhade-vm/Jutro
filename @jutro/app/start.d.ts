export function removeGlobalErrorCapture(errorListener: any): void;
export const errorListenersByRootId: {};
/**
 * @type { Record<string, { unmount: () => void }>}
 */
export const reactRootsById: Record<string, {
    unmount: () => void;
}>;
export function start(Main: any, launchProps?: {}): {
    unmount: () => void;
};
