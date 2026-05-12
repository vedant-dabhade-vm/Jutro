/// <reference types="react" />
type UseDropdownMenuKeyboardNavigation = {
    dropdownRef: React.MutableRefObject<HTMLElement | undefined>;
    onKeyDown: React.KeyboardEventHandler<HTMLElement>;
    onHover: (itemId?: string) => void;
};
export declare const useDropdownMenuKeyboardNavigation: (isMenuOpen: boolean, autoFocus: boolean) => UseDropdownMenuKeyboardNavigation;
export {};
