import type { HTMLAttributes } from 'react';
export type BurgerMenuProps = {
    children?: React.ReactNode;
    /**
     * Determines open state of burger menu
     */
    open?: boolean;
    /**
     * Callback for open state change
     */
    onOpenChange?: (open: boolean) => void;
    /**
     * If true, the close button is not rendered.
     * If false BurgerMenu renders the close button.
     * @default false
     */
    hideCloseButton?: boolean;
} & HTMLAttributes<HTMLElement>;
