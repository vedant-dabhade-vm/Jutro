import React from 'react';
import { ToastProps, ToastTrigger } from './types';
import 'react-toastify/dist/ReactToastify.css';
type ToastProviderStaticMethods = {
    toast: ToastTrigger;
    setToastTrigger: (trigger: ToastTrigger) => void;
};
export declare const ToastProvider: React.FC<ToastProps> & ToastProviderStaticMethods;
export {};
