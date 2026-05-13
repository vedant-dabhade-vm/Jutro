/// <reference types="react" />
type BurgerMenuContextType = {
    closeMenu: () => void;
    closeOnItemClick?: boolean;
};
export declare const BurgerMenuContext: import("react").Context<BurgerMenuContextType>;
export {};
