import React from 'react';
import { IntlMessageShape } from '@jutro/prop-types';
import type { IconType } from '../../../internal/Icon/IconAdapter';
export type RecoveryAction = {
    label: IntlMessageShape;
    callback: () => unknown;
};
export type ErrorNoticePropTypes = {
    icon?: IconType;
    mainMessage?: IntlMessageShape;
    detailedMessage?: IntlMessageShape;
    error?: Error;
    showErrorMessage?: boolean;
    actions?: RecoveryAction[];
    noticeStyle?: string;
};
export declare const errorNoticePropTypes: React.WeakValidationMap<ErrorNoticePropTypes>;
/**
 * A customizable presentational component capable of rendering acceptable error
 * UIs in production
 */
export declare const ErrorNotice: React.FC<ErrorNoticePropTypes>;
