import React from 'react';
import { IntlMessageShape } from '@jutro/prop-types';
import type { LinkProps } from '../../internal/Link/LinkLegacy';
export declare const InlineNotificationTooltip: ({ title, message, linkProps, isTooltipEnabled, }: {
    title: React.ReactElement;
    message: IntlMessageShape;
    linkProps?: LinkProps | undefined;
    isTooltipEnabled?: boolean | undefined;
}) => React.ReactElement;
