/** @type {import('/types').ModalNextEmitterType} */
export class ModalNextEmitter extends EventEmitter<string | symbol, any> {
    constructor();
    showAlert(...args: any[]): Promise<any>;
    showConfirm(...args: any[]): Promise<any>;
    showModal(...args: any[]): Promise<any>;
}
export function withModalContext(Component: any): React.ComponentType<any>;
/** @type {React.FC<import('/types').ModalNextProviderProps>} */
export const ModalNextProvider: React.FC<any>;
export function useModal(): any;
import { EventEmitter } from "eventemitter3";
import React from "react";
