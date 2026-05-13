import React from 'react';
import { AuthError } from '@jutro/auth';
import type { IntlMessageShape } from '@jutro/prop-types';
type AuthErrorPageProps = {
    error: AuthError;
    errorMappers?: ErrorToDetailsMapper[];
};
type RecoveryAction = {
    label: IntlMessageShape;
    callback: () => unknown;
};
type ErrorDetails = {
    name: IntlMessageShape;
    message: IntlMessageShape;
    actions?: RecoveryAction[];
};
type ErrorToDetailsMapper = (err: AuthError) => ErrorDetails | undefined;
export declare const AuthErrorPage: React.FC<AuthErrorPageProps>;
export {};
