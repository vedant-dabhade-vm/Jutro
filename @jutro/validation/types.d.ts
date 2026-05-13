import { Translator } from '@jutro/locale';
import { DateValueShape, FormDataType, InternalDataType, IntlMessageShape, ResolveFormValidationType, ValidationMessageShapeType } from '@jutro/prop-types';
export type RuleCallbackType = (value: FormDataType | InternalDataType | File | undefined, path: string, translator: Translator) => string | NotifiableMessage | undefined;
export type RulesType = {
    [key: string]: RuleCallbackType | RuleCallbackType[];
};
export type InputPatternFunction = (input: string, message: IntlMessageShape | ValidationMessageShapeType | undefined) => IntlMessageShape | ValidationMessageShapeType | undefined;
export type OnValidationChangeType = (isValid: boolean, validationMessages: Record<string, FormMessageShapeType>, hasWarnings: boolean) => void;
type FormModeType = 'opaque' | 'transparent';
export interface UseValidationInterface {
    formData?: FormDataType;
    formPath?: string;
    formRules?: RulesType;
    formInvalidMessage?: IntlMessageShape;
    formWarningMessage?: IntlMessageShape;
    formMode?: FormModeType;
    onValidationChange?: OnValidationChangeType;
    isValidationIgnored?: boolean;
}
export type RuleConfig = string | number | boolean | DateValueShape;
export type RuleConfigTuple = [RuleConfig, IntlMessageShape?];
export type RuleConfigOptions = Record<string, any>;
export type RuleFactory = (ruleParams: RuleConfigTuple, options?: RuleConfigOptions) => RuleCallbackType;
export type DateRuleConfigTuple = [DateValueShape, IntlMessageShape?];
export type DateRuleFactory = (ruleParams: DateRuleConfigTuple, options?: RuleConfigOptions) => RuleCallbackType;
export type FormMessageShapeType = ValidationMessageShapeType | IntlMessageShape;
export type FormMessagesType = Record<string, FormMessageShapeType>;
export type FieldMessagesKeys = 'required' | 'requiredWithLabel' | 'minValue' | 'maxValue' | 'email' | 'alphanumeric' | 'lowercase' | 'uppercase' | 'url' | 'regex' | 'incompleteInput' | 'invalidPhone' | 'maxFileNameLengthMessage' | 'incorrectFileTypeMessage' | 'maxFileSizeKBMessage' | 'minDate' | 'maxDate' | 'invalidDate' | 'uploadError' | 'minYear' | 'maxYear' | 'validatePhone' | `validatePhoneError${string | number}`;
export type RegisterValidationType = (path: string, rulesConfig: RuleConfigTuple | RuleConfig, options?: RuleConfigOptions, onIsValidCallback?: (x: unknown) => void) => void;
export type NotifiableMessage = ValidationMessageShapeType | IntlMessageShape;
export type NotifyParentFormType = (path: string, message?: NotifiableMessage) => void;
export type GroupedMessagesType = {
    [key: string]: Record<string, any[]>;
};
export interface UseValidationReturnInterface {
    registerValidation: RegisterValidationType;
    notifyParentForm: NotifyParentFormType;
    resolveFormValidation: ResolveFormValidationType;
    validationMessages?: GroupedMessagesType;
}
export type FormContextType = {
    registerValidation?: RegisterValidationType;
    resolveFormValidation?: ResolveFormValidationType;
    notifyParentForm?: NotifyParentFormType;
};
export type ValidationCallbackType = {
    [key: string]: (x: unknown) => void;
};
export type MultipleMessageMapType = {
    [key: string]: boolean;
};
export {};
