import React from 'react';
import { IntlMessageShape } from '@jutro/prop-types';
import type { IconType } from '../../../internal/Icon/IconAdapter';
type StepProps = {
    title: IntlMessageShape;
    visited?: boolean;
    active?: boolean;
};
export type PhaseProgressProps = {
    /**
     * Component's identifier. Should be unique on a per-page basis.
     */
    id?: string;
    /**
     * Steps
     */
    steps: StepProps[];
    /**
     * Text part for labeling the phase
     */
    title: IntlMessageShape;
    /**
     * Icon component or icon name, for instance SearchIcon or `gw-search` displayed as a part of label
     * Note: icon name passed as a string is deprecated
     */
    icon?: IconType;
    /**
     * Callback function triggered when the phase is clicked
     */
    onClick?: (event: React.SyntheticEvent) => void;
    /**
     * Additional class name for the component
     */
    className?: string;
    /**
     * Flag determining if phase should be shown as an error
     */
    isError?: boolean;
    /**
     * Flag determining if phase label should be displayed
     */
    showLabel?: boolean;
};
export declare const PhaseProgress: React.FC<PhaseProgressProps>;
export declare const phaseProgressPropTypes: React.WeakValidationMap<PhaseProgressProps>;
export {};
