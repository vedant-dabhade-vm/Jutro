/**
 * @deprecated Please use FieldComponent's validation mechanism instead.
 */
declare const deprecatedUseValidation: (...args: any) => any;
/**
 * @deprecated Please use FieldComponent's validation mechanism instead.
 */
declare const deprecateduUseGetLabelMap: (...args: any) => any;
/**
 * @deprecated Please use FieldComponent's validation mechanism instead.
 */
declare const deprecatedGetListOfPaths: (...args: any) => any;
/**
 * @deprecated Please use FieldComponent's validation mechanism instead.
 */
declare const deprecatedGetValidationMessageStyle: (...args: any) => any;
export { deprecatedUseValidation as useValidation, deprecateduUseGetLabelMap as useGetLabelMap, deprecatedGetListOfPaths as getListOfPaths, deprecatedGetValidationMessageStyle as getValidationMessageStyle, };
export { ValidationContext } from './validationMechanism/validationContext';
export type { RuleCallbackType, RulesType, UseValidationInterface, RegisterValidationType, NotifyParentFormType, UseValidationReturnInterface, FormContextType, FormMessagesType, FormMessageShapeType, OnValidationChangeType, } from './types';
