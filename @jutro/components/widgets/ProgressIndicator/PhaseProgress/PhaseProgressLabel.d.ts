import React from 'react';
import { IntlMessageShape } from '@jutro/prop-types';
import type { IconType } from '../../../internal/Icon/IconAdapter';
type PhaseProgressLabelProps = {
    /**
     * Phase id
     */
    id?: string;
    /**
     * Phase title
     */
    title?: IntlMessageShape;
    /**
     * Current step title
     */
    stepTitle?: IntlMessageShape;
    /**
     * Icon component or icon name, for instance SearchIcon or `gw-search`
     * Note: icon name passed as a string is deprecated
     */
    icon?: IconType;
    /**
     * Flag indicating if a phase is complete
     */
    complete?: boolean;
    /**
     * Flag indicating if a phase is active
     */
    active?: boolean;
    /**
     * Flag indicating if a phase is in error state
     */
    isError?: boolean;
    /**
     * Flag indicating if a phase is disabled
     */
    disabled?: boolean;
};
export declare const PhaseProgressLabel: React.FC<PhaseProgressLabelProps>;
export {};
