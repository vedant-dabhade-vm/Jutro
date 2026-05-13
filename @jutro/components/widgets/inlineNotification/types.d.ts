import { IntlMessageShape, ValidationMessageShapeType } from '@jutro/prop-types';
type InlineBundleValidationMessagesShape = {
    fieldId?: string | number;
} & ValidationMessageShapeType;
export type NotificationType = 'warning' | 'error' | 'info' | 'success';
export type MessageObject = Record<string, InlineBundleValidationMessagesShape[]>;
export type BundledMessages = Partial<Record<NotificationType, MessageObject>>;
export type MessageProps = Partial<Record<NotificationType | 'dismiss', IntlMessageShape>>;
export type HighestSeverity = {
    messages: MessageObject | undefined;
    type: NotificationType;
};
export {};
