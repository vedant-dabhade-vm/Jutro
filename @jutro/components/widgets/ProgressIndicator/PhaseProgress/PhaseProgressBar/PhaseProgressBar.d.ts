import React from 'react';
import { PhaseProgressProps } from '../PhaseProgress';
export type PhaseProgressBarProps = {
    /**
     * Phases in the progress indicator
     */
    phases: PhaseProgressProps[];
    /**
     * Class to override progress bar styles
     */
    className?: string;
};
export declare const PhaseProgressBar: React.FC<PhaseProgressBarProps>;
