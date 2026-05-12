import { AvailableValueObjectShape, AvailableValuesCodeNameObject } from '@jutro/prop-types';
/**
 * Returns true if value is 'true' or false if value is 'false'.
 * Otherwise the value is returned.
 */
export declare const tryToCastToBoolean: <T extends unknown>(value: T) => boolean | T;
export declare const isAvailableValuesCodeNameObject: (option: AvailableValueObjectShape) => option is AvailableValuesCodeNameObject;
export declare const findAvailableValue: (targetValue: string) => (option: AvailableValueObjectShape) => boolean;
