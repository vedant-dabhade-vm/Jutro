import type { HTMLAttributes, ReactNode } from 'react';
export type HeaderPanelProps = {
    /**
     * HeaderPanel content.
     */
    children: ReactNode;
    /**
     * HeaderPanel position. If nothing is passed, the HeaderPanel has position set to 'relative'.
     * @default relative
     */
    position?: 'relative' | 'fixed' | 'sticky';
} & HTMLAttributes<HTMLElement>;
