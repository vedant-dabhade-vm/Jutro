import { ComponentType, Requireable, WeakValidationMap } from 'react';
import { IntlMessageShape } from './intlMessageShape';
/**
 * To be shared by components that have a 'dataType' prop
 */
export declare const DATA_TYPE_OBJECT = "object";
export declare const DATA_TYPE_STRING = "string";
export declare const DATA_TYPE_NUMBER = "number";
export declare const DATA_TYPE_GW_REST_STRING = "gw-rest-string";
export declare const DATA_TYPE_GW_REST_OBJECT = "gw-rest-object";
export declare const DATA_TYPE_DATE_TIME = "date-time";
export type DataTypeShape = 'object' | 'string';
/**
 * Default prop type for dataType
 */
export declare const dataTypeShape: Requireable<string>;
export type CurrencyFieldDataTypeShape = 'object' | 'string' | 'number' | 'gw-rest-string' | 'gw-rest-object';
export declare const currencyDataTypeShape: Requireable<CurrencyFieldDataTypeShape>;
export type DataTypeShapeWithNumber = 'object' | 'string' | 'number';
export declare const numberDataType: DataTypeShapeWithNumber[];
export declare const dataTypeShapeWithNumber: Requireable<DataTypeShapeWithNumber>;
export type DataTypeShapeWithDateTime = 'object' | 'string' | 'date-time';
export declare const dateTimeDataType: DataTypeShapeWithDateTime[];
export declare const dataTypeShapeWithDateTime: Requireable<DataTypeShapeWithDateTime>;
export type DataTypeShapeWithPhone = 'object' | 'string';
export declare const phoneDateType: DataTypeShapeWithPhone[];
export declare const dataTypeShapeWithPhone: Requireable<DataTypeShapeWithPhone>;
type IconTypeObject = {
    icon?: ComponentType | string;
    iconClassName?: string;
    iconPosition?: 'right' | 'left';
    iconSize?: 'small' | 'medium' | 'large';
};
export type AvailableValuesIdDisplayNameObject = {
    id?: string | number;
    displayName?: IntlMessageShape;
    subtitle?: IntlMessageShape;
    secondaryLabel?: IntlMessageShape;
} & IconTypeObject;
export declare const availableValuesIdDisplayNameObject: WeakValidationMap<AvailableValuesIdDisplayNameObject>;
export type AvailableValuesCodeNameObject = {
    code?: string | number;
    name?: IntlMessageShape;
    subtitle?: IntlMessageShape;
    secondaryLabel?: IntlMessageShape;
} & IconTypeObject;
export declare const availableValuesCodeNameObject: WeakValidationMap<AvailableValuesCodeNameObject>;
export type AvailableValueObjectShape = AvailableValuesIdDisplayNameObject | AvailableValuesCodeNameObject;
/**
 * Format of the available value prop for components using dataType='object'
 */
export declare const availableValueObjectShape: Requireable<AvailableValueObjectShape>;
export type DefaultAvailableValuePropType = string | boolean | number | AvailableValuesIdDisplayNameObject;
/**
 * The default prop type for components using availableValues
 */
export declare const defaultAvailableValuePropType: Requireable<DefaultAvailableValuePropType>;
export {};
