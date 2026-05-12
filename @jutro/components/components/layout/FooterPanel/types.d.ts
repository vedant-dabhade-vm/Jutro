import type { HTMLAttributes, ReactNode } from 'react';
export type FooterPanelProps = {
    /**
     * Footer content.
     */
    children: ReactNode;
} & HTMLAttributes<HTMLElement>;
