import React from 'react';
export type MessagesType = Record<string, string>;
export type LoaderType = (language: string) => MessagesType | Promise<MessagesType>;
export type OnLoadType = (messages: MessagesType) => void;
export type MessagesLoaderProps = {
    language: string;
    loaders: Array<LoaderType>;
    onLoad: OnLoadType;
};
export declare const MessagesLoader: React.NamedExoticComponent<MessagesLoaderProps>;
