/// <reference types="react" />
import type { DataTypeShapeWithNumber, DatePropValidationShape, PropValidationShape } from '@jutro/prop-types';
import type { YearValueShape } from './types';
export declare function getYearFromValue(value?: YearValueShape): Date | undefined;
export declare function yearValueToDataType(value?: string, dataType?: DataTypeShapeWithNumber): YearValueShape | undefined;
export declare function twoToFourDigitYear(inputValue: string, minYear?: DatePropValidationShape, maxYear?: DatePropValidationShape): string;
export declare function getInputFormat(inputFormat?: PropValidationShape<'yyyy' | 'yy'>): string | undefined;
export declare function isValidYear(val?: string, length?: number): boolean;
export declare function preventDefaultIfNotNumberKey(evt: React.KeyboardEvent<HTMLInputElement>): void;
