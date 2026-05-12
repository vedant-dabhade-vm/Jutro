import React from 'react';
import type { ComponentProps } from 'react';
import type { BreakpointConsumerProps } from '@jutro/layout';
import { WithNoDeprecationWarning } from '@jutro/platform';
import type { IntlMessageShape } from '@jutro/prop-types';
type SimpleProgressBarBaseProps = {
    /**
     * Number of steps that were completed
     */
    completed: number;
    /**
     * Total number of steps
     */
    total: number;
    /**
     * Hint path to value
     * @deprecated since v10.2.0 Please do not use path prop. It will be removed in the future
     */
    path?: string;
    /**
     * Number of steps that were completed when used with path
     * @deprecated since v10.2.0 Please do not use value prop. It will be removed in the future
     */
    value?: number;
    /**
     * A unique ID for this element
     * @deprecated since v10.2.0 Please do not use id prop. It will be removed in the future
     */
    id?: string;
    /**
     * Class to override whole component styles
     */
    className?: string;
    /**
     * Class to override progress bar styles
     * @deprecated since v10.2.0 Please do not use progressBarClassName prop. It will be removed in the future
     */
    progressBarClassName?: string;
    /**
     * Class to override progress bar step styles
     * @deprecated since v10.2.0 Please do not use stepClassName prop. It will be removed in the future
     */
    stepClassName?: string;
    /**
     * Label of the progress bar
     */
    label?: IntlMessageShape;
    /**
     * Hides label. If you need to make component without label and accessible, provide label prop and set hideLabel to true -> aria-label attribute will be set to label.
     */
    hideLabel?: boolean;
    /**
     * Allows you to select position of the progress bar label
     */
    labelPosition?: SimpleProgressBarLabelPosition;
    /**
     * Shows progress label
     */
    showProgressLabel?: boolean;
    /**
     * If true, shows percentage progress instead of fractions
     */
    showPercentageProgress?: boolean;
};
export type SimpleProgressBarLabelPosition = 'top' | 'bottom';
export type SimpleProgressBarProps = ComponentProps<'div'> & BreakpointConsumerProps<SimpleProgressBarBaseProps>;
export declare const SimpleProgressBar: React.FC<WithNoDeprecationWarning<SimpleProgressBarProps>>;
export {};
