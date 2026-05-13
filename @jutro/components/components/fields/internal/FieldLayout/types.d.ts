import React from 'react';
import type { IntlMessageShape } from '@jutro/prop-types';
import type { LabelProps } from '../FieldLabel/types';
import type { StateMessagesProps } from '../FieldMessage/types';
import type { AttributesProps } from '../InputGeneric/types';
export type ChildWrapperProps = {
    internalClassName?: string;
    useInternalClass?: boolean;
    customClassName?: string;
    children?: React.ReactNode;
};
export type FieldLayoutProps = Pick<LabelProps, 'labelPosition'> & Pick<AttributesProps, 'className'> & {
    displayOnly?: boolean;
} & {
    children?: React.ReactNode;
};
export type FieldLayoutInputProps = FieldLayoutProps & {
    disabled?: boolean;
};
export type UseFieldCommonProps<T = Record<string, unknown>> = T & LabelProps & StateMessagesProps & {
    id?: string;
    placeholder?: IntlMessageShape;
    /**
     * If true, the label is not visible
     * @default false
     */
    hideLabel?: boolean;
    /**
     * If true, component is rendered as required and label has asterisk
     * @default false
     */
    required?: boolean;
    /**
     * If true, component is rendered in disabled state
     * @default false
     */
    disabled?: boolean;
    /**
     * If true, displays the component value as a plain text. Consider using `readonly` instead, if possible, because plain text has much worse accessibility than readonly inputs.
     * @default false
     */
    displayOnly?: boolean;
    /**
     * If true, displays the component in a read-only mode.
     * @default false
     */
    readOnly?: boolean;
};
export type TranslatedProps = {
    label: string;
    tooltip: {
        text: string;
        trigger?: string;
    };
    secondaryLabel?: string;
    placeholder?: string;
};
export type FieldCommonProps = Pick<UseFieldCommonProps, 'hideLabel' | 'disabled' | 'labelPosition' | 'displayOnly' | 'readOnly'> & {
    fieldMessagesProps: {
        fieldMessageId: string;
        fieldMessages: IntlMessageShape[];
        fieldState?: 'error';
        isInvalid: boolean;
    };
};
export type FieldCommonCustomProps = {
    classes?: {
        messageLayout?: string;
        inputLayout?: string;
        fieldLayout?: string;
        labelLayout?: string;
    };
    input: React.ReactElement;
    label?: React.ReactElement;
};
export type UseFieldCommonResult<T = Record<string, unknown>> = Omit<T, keyof TranslatedProps | keyof FieldCommonProps | keyof StateMessagesProps> & {
    fieldId: string;
    translatedProps: TranslatedProps;
    fieldProps: FieldCommonProps;
};
