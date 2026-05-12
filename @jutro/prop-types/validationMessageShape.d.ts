import PropTypes from 'prop-types';
import type { WeakValidationMap } from 'react';
import { DateValueShape } from './dateValueShape';
import { IntlMessageShape } from './intlMessageShape';
export type MessageType = 'error' | 'warning' | 'success' | 'info';
export type ValidationMessageShapeType = {
    message?: IntlMessageShape;
    details?: IntlMessageShape;
    type: MessageType;
};
export declare const validationMessageShapeType: WeakValidationMap<ValidationMessageShapeType>;
export type InternalDataType = string | number | boolean;
export type FormDataType = Record<string, InternalDataType | Record<string, InternalDataType | undefined> | undefined>;
export type ResolveFormValidationType = (path: string, value?: FormDataType, id?: string) => ValidationMessageShapeType | IntlMessageShape | undefined;
/**
 * Default PropTypes shape for l10n props
 */
export declare const validationMessageShape: PropTypes.Requireable<string | ValidationMessageShapeType>;
export declare const getValidationRuleShape: <T>(ruleProptype: PropTypes.Requireable<T>) => PropTypes.Requireable<NonNullable<T> | (unknown[] & {
    0: NonNullable<T>;
    1: IntlMessageShape | null | undefined;
    length: number;
})>;
export declare const dateValidationRuleShape: PropTypes.Requireable<NonNullable<DateValueShape> | (unknown[] & {
    0: NonNullable<DateValueShape>;
    1: IntlMessageShape | null | undefined;
    length: number;
})>;
export declare const booleanValidationRuleShape: PropTypes.Requireable<boolean | (unknown[] & {
    0: boolean;
    1: IntlMessageShape | null | undefined;
    length: number;
})>;
export declare const stringValidationRuleShape: PropTypes.Requireable<string | (unknown[] & {
    0: string;
    1: IntlMessageShape | null | undefined;
    length: number;
})>;
export type BooleanPropValidationShape = boolean | (unknown[] & {
    0: NonNullable<boolean>;
    1: IntlMessageShape | null | undefined;
    length: number;
});
export type DatePropValidationShape = DateValueShape | (unknown[] & {
    0: NonNullable<DateValueShape>;
    1: IntlMessageShape | null | undefined;
    length: number;
});
export type StringPropValidationShape = string | (unknown[] & {
    0: NonNullable<string>;
    1: IntlMessageShape | null | undefined;
    length: number;
});
export type PropValidationShape<T> = T | (unknown[] & {
    0: NonNullable<T>;
    1: IntlMessageShape | null | undefined;
    length: number;
});
