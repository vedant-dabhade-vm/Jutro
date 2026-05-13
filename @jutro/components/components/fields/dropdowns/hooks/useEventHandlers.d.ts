export declare const useEventHandlers: (buttonRef: React.MutableRefObject<Element | null>, optionsRef: React.MutableRefObject<Element | null>, onFocus?: ((event: React.FocusEvent) => void) | undefined, onBlur?: ((event: React.FocusEvent) => void) | undefined) => {
    handleFocus: React.FocusEventHandler<Element>;
    handleBlur: React.FocusEventHandler<Element>;
};
