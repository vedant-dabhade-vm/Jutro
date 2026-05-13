export const fieldValueComponentMap: {
    currency: {
        component: React.FC<PropTypes.InferProps<{
            id: PropTypes.Validator<string>;
            className: PropTypes.Requireable<string>;
            path: PropTypes.Requireable<string>;
            tag: PropTypes.Requireable<string>;
            prefix: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
            suffix: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
            _rest: PropTypes.Requireable<any>;
            value?: React.Validator<NonNullable<string | number | PropTypes.InferProps<{
                amount: PropTypes.Requireable<NonNullable<string | number | null | undefined>>;
                currency: PropTypes.Requireable<string>;
            }> | null | undefined> | null | undefined> | undefined;
            currency?: React.Validator<string | null | undefined> | undefined;
            placeholder?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            amount?: React.Validator<NonNullable<string | number | null | undefined> | null | undefined> | undefined;
            currencyDisplay?: React.Validator<string | null | undefined> | undefined;
            showFractions?: React.Validator<boolean | null | undefined> | undefined;
            showGrouping?: React.Validator<boolean | null | undefined> | undefined;
        }>>;
    };
    date: {
        component: React.FunctionComponent<import("./types").DateValueProps>;
    };
    'date-time': {
        component: React.FunctionComponent<import("./types").DateValueProps>;
    };
    decimal: {
        component: React.FC<PropTypes.InferProps<{
            _rest: PropTypes.Requireable<any>;
            placeholder: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
            format: PropTypes.Requireable<string>;
            showFractions: PropTypes.Requireable<boolean>;
            minimumFractionDigits: PropTypes.Requireable<number>;
            maximumFractionDigits: PropTypes.Requireable<number>;
            showGrouping: PropTypes.Requireable<boolean>;
            value: PropTypes.Requireable<number>;
            id: PropTypes.Validator<string>;
            className: PropTypes.Requireable<string>;
            path: PropTypes.Requireable<string>;
            tag: PropTypes.Requireable<string>;
            prefix: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
            suffix: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
        }>>;
        componentProps: {
            format: string;
            showFractions: boolean;
        };
    };
    integer: {
        component: React.FC<PropTypes.InferProps<{
            _rest: PropTypes.Requireable<any>;
            placeholder: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
            format: PropTypes.Requireable<string>;
            showFractions: PropTypes.Requireable<boolean>;
            minimumFractionDigits: PropTypes.Requireable<number>;
            maximumFractionDigits: PropTypes.Requireable<number>;
            showGrouping: PropTypes.Requireable<boolean>;
            value: PropTypes.Requireable<number>;
            id: PropTypes.Validator<string>;
            className: PropTypes.Requireable<string>;
            path: PropTypes.Requireable<string>;
            tag: PropTypes.Requireable<string>;
            prefix: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
            suffix: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
        }>>;
        componentProps: {
            format: string;
            showFractions: boolean;
        };
    };
    number: {
        component: React.FC<PropTypes.InferProps<{
            _rest: PropTypes.Requireable<any>;
            placeholder: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
            format: PropTypes.Requireable<string>;
            showFractions: PropTypes.Requireable<boolean>;
            minimumFractionDigits: PropTypes.Requireable<number>;
            maximumFractionDigits: PropTypes.Requireable<number>;
            showGrouping: PropTypes.Requireable<boolean>;
            value: PropTypes.Requireable<number>;
            id: PropTypes.Validator<string>;
            className: PropTypes.Requireable<string>;
            path: PropTypes.Requireable<string>;
            tag: PropTypes.Requireable<string>;
            prefix: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
            suffix: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
        }>>;
        componentProps: {
            format: string;
            showFractions: boolean;
        };
    };
    percent: {
        component: React.FC<PropTypes.InferProps<{
            _rest: PropTypes.Requireable<any>;
            placeholder: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
            format: PropTypes.Requireable<string>;
            showFractions: PropTypes.Requireable<boolean>;
            minimumFractionDigits: PropTypes.Requireable<number>;
            maximumFractionDigits: PropTypes.Requireable<number>;
            showGrouping: PropTypes.Requireable<boolean>;
            value: PropTypes.Requireable<number>;
            id: PropTypes.Validator<string>;
            className: PropTypes.Requireable<string>;
            path: PropTypes.Requireable<string>;
            tag: PropTypes.Requireable<string>;
            prefix: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
            suffix: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
        }>>;
        componentProps: {
            format: string;
            showFractions: boolean;
        };
    };
    year: {
        component: React.FC<PropTypes.InferProps<{
            _rest: PropTypes.Requireable<any>;
            placeholder: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
            format: PropTypes.Requireable<string>;
            showFractions: PropTypes.Requireable<boolean>;
            minimumFractionDigits: PropTypes.Requireable<number>;
            maximumFractionDigits: PropTypes.Requireable<number>;
            showGrouping: PropTypes.Requireable<boolean>;
            value: PropTypes.Requireable<number>;
            id: PropTypes.Validator<string>;
            className: PropTypes.Requireable<string>;
            path: PropTypes.Requireable<string>;
            tag: PropTypes.Requireable<string>;
            prefix: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
            suffix: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
        }>>;
    };
};
/**
 * Renders a formatted value using the `tag` and `datatype` property to wrap
 * the value.
 *
 * @type {React.FC<PropTypes.InferProps<typeof fieldValuePropTypes>>}
 */
export const FieldValue: React.FC<PropTypes.InferProps<typeof fieldValuePropTypes>>;
import PropTypes from "prop-types";
import React from "react";
declare namespace fieldValuePropTypes {
    export const id: PropTypes.Validator<string>;
    export const className: PropTypes.Requireable<string>;
    export const datatype: PropTypes.Requireable<string>;
    export const path: PropTypes.Requireable<string>;
    export { intlMessageShape as placeholder };
    export const value: PropTypes.Requireable<NonNullable<string | number | boolean | object | null | undefined>>;
    export { intlMessageShape as prefix };
    export { intlMessageShape as suffix };
    export const tag: PropTypes.Requireable<string>;
}
import { intlMessageShape } from "@jutro/prop-types/src/intlMessageShape";
export {};
