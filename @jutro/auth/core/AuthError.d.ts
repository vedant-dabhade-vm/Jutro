import { AuthErrorCodes } from './AuthErrorCodes';
export declare class AuthError extends Error {
    errorCode?: string;
    constructor({ errorCode, message, cause, }: {
        errorCode?: keyof typeof AuthErrorCodes;
        message?: string;
        cause?: unknown;
    });
    toString(): string;
}
