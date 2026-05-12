declare global {
    interface Window {
        __JUTRO_SHELL_CONTEXT_LOADED__: boolean;
    }
}
type StyleLoaderInsertType = ((linkTag: HTMLLinkElement) => void) | undefined;
export declare const styleLoaderInsertFactory: () => StyleLoaderInsertType;
export {};
