import React from 'react';
import type { MessagesType } from './MessagesLoader';
export type MessagesState = {
    messages: MessagesType;
    isMessagesLoaded: boolean;
    isMessagesLoadedTSM: boolean;
    languagesLoaded: boolean;
};
export type LanguagesLoadedAction = {
    type: 'languagesLoaded';
};
export type MessagesLoadedAction = {
    type: 'messagesLoaded';
    payload: MessagesType;
};
export type MessagesLoadedTSMAction = {
    type: 'messagesLoadedTSM';
    payload: MessagesType;
};
export type MessagesAction = LanguagesLoadedAction | MessagesLoadedAction | MessagesLoadedTSMAction;
export declare const MessagesContext: React.Context<{
    messagesState: MessagesState;
    messagesDispatch: (...args: any[]) => void;
}>;
export type MessageContextProviderProps = {
    children: React.ReactNode;
};
export declare const MessagesContextProvider: React.NamedExoticComponent<MessageContextProviderProps>;
