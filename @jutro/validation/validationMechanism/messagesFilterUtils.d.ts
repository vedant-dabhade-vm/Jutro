import type { FormMessagesType, GroupedMessagesType } from '../types';
export declare const excludeMultiMessageWarningsFromMessages: (validationMessages: FormMessagesType) => FormMessagesType;
export declare const groupCurrentValidationMessages: (messageObject: FormMessagesType) => GroupedMessagesType;
export declare const getMessagesCount: (messageObject: Record<string, any[]>) => number;
