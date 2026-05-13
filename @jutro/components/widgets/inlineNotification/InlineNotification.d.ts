import React from 'react';
import { IntlMessageShape } from '@jutro/prop-types';
import type { LinkProps } from '../../internal/Link/LinkLegacy';
import { BundledMessages, MessageProps, NotificationType } from './types';
export type InlineNotificationProps = {
    /**
     * If true, the dismiss button appears with this component
     */
    isDismissable?: boolean;
    /**
     * Phrase allowing to set the color and appearance of the notification (success, warning, error, info)
     */
    type?: NotificationType;
    /**
     * If true, attributes 'aria-hidden' and 'role' will be added
     */
    isEmbeddedNotification?: boolean;
    /**
     * Enables the tooltip to show a full message
     */
    isTooltipEnabled?: boolean;
    /**
     * If true, the bundled messages card will be open
     */
    isBundleOpenByDefault?: boolean;
    /**
     *  Function called when the notification disappears
     */
    onClosed?: () => void;
    /**
     * CSS class name for this component
     */
    className?: string;
    /**
     * Shape of messages to display in bundled notifications
     */
    message?: IntlMessageShape | BundledMessages;
    /**
     * Message props (error message/aria-label)
     */
    messageProps?: MessageProps;
    /**
     *  Link prop used to navigate the user to an internal or external link
     */
    linkProps?: LinkProps;
    /**
     * Component unique identifier
     * @deprecated since v10.1.0
     */
    id?: string;
};
/**
 * A notification message.
 */
export declare const InlineNotification: React.FC<InlineNotificationProps>;
