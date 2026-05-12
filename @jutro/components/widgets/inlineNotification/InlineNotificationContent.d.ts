import React from 'react';
import { IntlMessageShape } from '@jutro/prop-types';
import type { LinkProps } from '../../internal/Link/LinkLegacy';
import { MessageProps, NotificationType } from './types';
type InlineNotificationContentProps = {
    handleDismiss?: () => unknown;
    linkProps?: LinkProps;
    isDismissable?: boolean;
    isEmbeddedNotification?: boolean;
    message: IntlMessageShape;
    messageProps?: MessageProps;
    type: NotificationType;
    isTooltipEnabled?: boolean;
};
export declare const InlineNotificationContent: ({ handleDismiss, linkProps, isDismissable, isEmbeddedNotification, message, messageProps, type, isTooltipEnabled, }: InlineNotificationContentProps) => React.ReactElement;
export {};
