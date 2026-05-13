import React from 'react';
import { IntlMessageShape } from '@jutro/prop-types';
import type { WithNoDeprecationWarning } from '@jutro/platform';
import type { IconType } from '../../internal/Icon/IconAdapter';
export type ChevronProps = {
    /**
     * CSS class name for this component
     */
    className?: string;
    /**
     * Icon component or icon name, for instance SearchIcon or `gw-search`
     * Note: icon name passed as a string is deprecated
     */
    chevronIcon?: IconType;
    /**
     * An optional flag indicating whether this chevron is open
     */
    isOpen?: boolean;
    /**
     * Message props(error message/aria-label)
     */
    messageProps?: {
        /**
         * accordion icon aria-label
         */
        label?: IntlMessageShape;
    };
    /**
     * Ref passed to the underlying Icon component
     */
    ref?: React.Ref<SVGSVGElement>;
};
export declare const Chevron: React.MemoExoticComponent<React.ForwardRefExoticComponent<Omit<WithNoDeprecationWarning<ChevronProps>, "ref"> & React.RefAttributes<SVGSVGElement>>>;
