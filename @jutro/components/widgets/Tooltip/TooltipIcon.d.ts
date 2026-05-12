import React from 'react';
import { IntlMessageShape, PlacementOptions, TooltipBaseShape } from '@jutro/prop-types';
import type { IconType } from '../../internal/Icon/IconAdapter';
export type TooltipIconProps = TooltipBaseShape & {
    /**
     * Used to identify the component, referenced to find it in the document tree
     * @deprecated since v10.4.0 Please do not use id prop. It will be removed in the future
     */
    id?: string;
    /**
     * Icon component or icon name, for instance SearchIcon or `gw-search` to be displayed as trigger element
     * Note: icon name passed as a string is deprecated
     */
    icon?: IconType;
    /**
     * Positions of the tooltip relative to its reference element (icon)
     */
    placement?: PlacementOptions;
    /**
     * Additional class name for the component, it will be applied to the trigger icon element
     */
    className?: string;
    /**
     * Allows to change the aria-label of a trigger icon
     */
    messageProps?: {
        showTooltip?: IntlMessageShape;
    };
    /**
     * Determines the order of flipping, i.e., which placements to prefer if a certain placement cannot be used
     */
    flipBehavior?: Array<'right' | 'bottom' | 'top' | 'left'>;
    /**
     * Information from Field Component to the TooltipIcon about the position of the label
     * @deprecated since v10.4.0 Please do not use labelPosition prop. It will be removed in the future
     */
    labelPosition?: 'top' | 'left';
    /**
     * Information from Field Component. If true, the label is displayed inline.
     * @deprecated since v10.4.0 Please do not use showInlineLabel prop. It will be removed in the future
     */
    showInlineLabel?: boolean;
    /**
     * Information from Field Component to link tooltip with related field.
     * @deprecated since v10.4.0 Please do not use fieldLabelId prop. It will be removed in the future
     */
    fieldLabelId?: string;
    /**
     * Displays the tooltip when the page is loaded
     */
    showOnInit?: boolean;
    /**
     * If `true`, trigger icon is disabled
     */
    disabled?: boolean;
    /**
     * The events (each separated by a space) which cause the tooltip to appear
     */
    trigger?: string;
};
export declare const TooltipIcon: React.FC<TooltipIconProps>;
