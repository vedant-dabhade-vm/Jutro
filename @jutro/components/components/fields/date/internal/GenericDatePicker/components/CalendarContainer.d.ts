import React from 'react';
export type CalendarContainerProps = {
    trigger: HTMLDivElement | null;
    focusFallback: HTMLButtonElement | null;
    isVisible?: boolean;
    onVisibilityChange: (isOpen?: boolean) => void;
};
export declare const CalendarContainer: React.FC<CalendarContainerProps & {
    children?: React.ReactNode;
    contentRef?: React.RefObject<HTMLDivElement>;
}>;
