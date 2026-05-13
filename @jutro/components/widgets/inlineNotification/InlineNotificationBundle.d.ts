import React from 'react';
import { BundledMessages, MessageProps } from './types';
type InlineNotificationBundleProps = {
    id: string;
    messages: BundledMessages;
    handleDismiss?: () => unknown;
    isDismissable?: boolean;
    isEmbeddedNotification?: boolean;
    messageProps?: MessageProps;
    isBundleOpenByDefault?: boolean;
};
export declare const InlineNotificationBundle: React.FC<InlineNotificationBundleProps>;
export {};
