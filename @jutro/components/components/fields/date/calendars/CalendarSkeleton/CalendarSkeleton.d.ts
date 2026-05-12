import React from 'react';
import type { Variant } from '../../types';
type CalendarSkeletonProps = {
    variant: Variant;
    onPreviousButtonClick: React.MouseEventHandler<HTMLButtonElement>;
    onNextButtonClick: React.MouseEventHandler<HTMLButtonElement>;
    onCurrentDateButtonClick: React.MouseEventHandler<HTMLButtonElement>;
    headerContent: React.ReactNode;
    className?: string;
    hideCurrentDateButton?: boolean;
    children: React.ReactNode;
};
export declare const CalendarSkeleton: React.FC<CalendarSkeletonProps & {
    contentRef?: React.RefObject<HTMLDivElement>;
}>;
export {};
