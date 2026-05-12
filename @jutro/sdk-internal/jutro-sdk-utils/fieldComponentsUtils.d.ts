import { Dispatch, ReactNode, SetStateAction } from 'react';
import { DynamicSchemaError, JSONSchemaCoverage, JSONSchemaField, XGwChoice } from '@digitalsdk/internal';
import type { CurrencyInputProps, NumberInputProps, SelectProps, TextAreaProps, TextInputProps } from '@jutro/components';
import type { DatePickerProps, TimePickerProps, ToggleButtonGroupProps } from '@jutro/components/new';
export declare const getChoices: (fieldSchema: JSONSchemaField) => XGwChoice[];
type JutroDate = {
    year: number;
    month: number;
    day: number;
};
type JutroTime = {
    hour: number;
    minute: number;
};
type JutroDateValueProp = JutroDate | Partial<JutroDate> | null | undefined;
type JutroTimeValueProp = JutroTime | null | undefined;
export declare const useDateState: (sdkFieldState: string | undefined, setSdkFieldState: (value: string | undefined) => void) => {
    datePickerState: JutroDateValueProp;
    onChange: (newDate: JutroDateValueProp) => void;
};
export declare const useDateTimeState: (sdkFieldState: string | undefined, setSdkFieldState: (value: string | undefined) => void) => {
    datePickerState: JutroDateValueProp;
    timePickerState: JutroTimeValueProp;
    onChange: (newDate: JutroDateValueProp, newTime: JutroTimeValueProp) => void;
};
export type BooleanFieldProps = {
    showSchemaValidationErrors?: boolean;
    toggleButtonGroupProps?: Partial<ToggleButtonGroupProps>;
    overrideProps?: Record<string, unknown>;
    /**
     * @deprecated
     */
    dangerouslySetClassName?: string;
};
export type TextFieldProps = {
    showSchemaValidationErrors?: boolean;
    textInputProps?: Partial<TextInputProps>;
    textAreaProps?: Partial<TextAreaProps>;
    overrideProps?: Record<string, unknown>;
    /**
     * @deprecated
     */
    dangerouslySetClassName?: string;
};
export type NumberFieldProps = {
    showSchemaValidationErrors?: boolean;
    numberInputProps?: Partial<NumberInputProps>;
    overrideProps?: Record<string, unknown>;
    /**
     * @deprecated
     */
    dangerouslySetClassName?: string;
};
export type DateFieldProps = {
    showSchemaValidationErrors?: boolean;
    datePickerProps?: Partial<DatePickerProps>;
    overrideProps?: Record<string, unknown>;
    /**
     * @deprecated
     */
    dangerouslySetClassName?: string;
};
export type DateTimeFieldProps = {
    showSchemaValidationErrors?: boolean;
    datePickerProps?: Partial<DatePickerProps>;
    timePickerProps?: Partial<TimePickerProps>;
    overrideProps?: Record<string, unknown>;
    /**
     * @deprecated
     */
    dangerouslySetClassName?: string;
};
export type SelectFieldProps = {
    showSchemaValidationErrors?: boolean;
    selectProps?: Partial<SelectProps>;
    overrideProps?: Record<string, unknown>;
    /**
     * @deprecated
     */
    dangerouslySetClassName?: string;
};
export type MonetaryAmountFieldProps = {
    showSchemaValidationErrors?: boolean;
    currencyInputProps?: Partial<CurrencyInputProps>;
    overrideProps?: Record<string, unknown>;
    /**
     * @deprecated
     */
    dangerouslySetClassName?: string;
};
export type FieldsListItem = {
    fieldName: string;
    FieldComponent: (props: BooleanFieldProps | TextFieldProps | NumberFieldProps | DateFieldProps | DateTimeFieldProps | SelectFieldProps | MonetaryAmountFieldProps) => JSX.Element;
};
export type CoveragesListItem = {
    coverageName: string;
    coverageFieldsList: FieldsListItem[];
    CoverageProvider: ({ children, path, showSchemaValidationErrors, }: {
        children: ReactNode;
        path: string;
        showSchemaValidationErrors?: boolean;
    }) => JSX.Element;
    useCoverage: () => {
        showSchemaValidationErrors: boolean;
        schema: JSONSchemaCoverage;
        state: {
            selected?: boolean;
            terms?: {
                [key: string]: any;
            };
        };
        setState: Dispatch<SetStateAction<any>>;
        validationResult: {
            isValid: boolean;
            errors: DynamicSchemaError[];
        };
        fields: {
            selected: {
                state?: boolean;
                setState?: Dispatch<SetStateAction<boolean>>;
            };
        };
        terms: {
            [key: string]: {
                state?: any;
                setState?: Dispatch<SetStateAction<any>>;
            };
        };
    };
};
export {};
