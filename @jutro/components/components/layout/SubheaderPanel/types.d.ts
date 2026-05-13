import type { HTMLAttributes, ReactNode } from 'react';
export type SubheaderPanelProps = {
    /**
     * SubheaderPanel content.
     */
    children: ReactNode;
    /**
     * SubheaderPanel position. If nothing is passed, the SubheaderPanel has position set to 'relative'.
     * @default relative
     */
    position?: 'relative' | 'fixed' | 'sticky';
} & HTMLAttributes<HTMLElement>;
