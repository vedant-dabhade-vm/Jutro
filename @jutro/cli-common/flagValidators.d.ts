import { ValidatorType } from '@jutro/types-cli';
export declare const validatePath: ValidatorType;
export declare const validateNodeModulesPath: ValidatorType;
export declare const validateProjectPath: ValidatorType;
export declare const validateWriteablePath: ValidatorType;
export declare const validateVersion: ValidatorType;
export declare const validateName: ValidatorType;
export declare const validateEmail: (email: string) => boolean | string;
export declare const customRegexValidation: ({ value, regex, errorMessage, }: {
    value: string | undefined;
    regex: RegExp;
    errorMessage: string;
}) => string | null | true;
export declare const validateUrl: ({ value, errorMessage, httpProtocolOnly, }: {
    value: string | undefined;
    errorMessage: string;
    httpProtocolOnly?: boolean | undefined;
}) => string | null | true;
