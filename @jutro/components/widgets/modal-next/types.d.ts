import React from 'react';
import EventEmitter from 'eventemitter3';
import { IntlMessageShape } from '@jutro/prop-types';
import { IconType } from '../../internal/Icon/IconAdapter';
export type ShowModal = (component: React.ReactElement) => Promise<any>;
export type ShowAlert = (props: {
    status?: string;
    icon?: IconType;
    title?: IntlMessageShape;
    message: IntlMessageShape;
    confirmButtonText?: IntlMessageShape;
}) => Promise<any>;
export type ShowConfirm = (props: {
    status?: string;
    icon?: IconType;
    title?: IntlMessageShape;
    message: IntlMessageShape;
    confirmButtonText?: IntlMessageShape;
    cancelButtonText?: IntlMessageShape;
}) => Promise<any>;
export type ModalFunctions = {
    showAlert: ShowAlert;
    showConfirm: ShowConfirm;
    showModal: ShowModal;
};
export type ModalNextEmitterType = Pick<InstanceType<typeof EventEmitter>, 'addListener' | 'removeListener'>;
export type ModalNextProviderProps = {
    emitter?: ModalNextEmitterType;
    modalFunctions?: ModalFunctions;
    appElementId?: string;
};
