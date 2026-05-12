/**
 * Imperative API for formatting currency values using current locale
 *
 * @param {import('react-intl').Intl} intl - instance of the imperative formatting API access object
 * @param {PropTypes.InferProps<FormattedCurrency.propTypes>} props - FormattedCurrency props
 * @param {{amount?: number | string, currency?: string } | string | number} [currencyObject] - optional override for currency value from props
 * @returns {string} - Formatted currency string
 */
export function formatCurrency(intl: any, props: PropTypes.InferProps<React.WeakValidationMap<PropTypes.InferProps<{
    /**
     * The numeric value to display
     */
    amount: PropTypes.Requireable<NonNullable<string | number | null | undefined>>;
    /**
     * The currency name to display for localization
     */
    currency: PropTypes.Requireable<string>;
    /**
     * How to display the currency in currency formatting, 'code', 'symbol' or 'name'
     */
    currencyDisplay: PropTypes.Requireable<string>;
    /**
     * If true, displays fractions with the amount
     */
    showFractions: PropTypes.Requireable<boolean>;
    /**
     * If true, displays grouping separators with the value
     */
    showGrouping: PropTypes.Requireable<boolean>;
    /**
     * Value to display in the format of string|number|object
     */
    value: PropTypes.Requireable<NonNullable<string | number | PropTypes.InferProps<{
        amount: PropTypes.Requireable<NonNullable<string | number | null | undefined>>;
        currency: PropTypes.Requireable<string>;
    }> | null | undefined>>;
    /**
     * The string to display in the UI if 'amount' is undefined/null
     */
    placeholder: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
}>> | undefined>, currencyObject?: string | number | {
    amount?: string | number | undefined;
    currency?: string | undefined;
} | undefined): string;
export const valueParserMap: {
    object: {
        getValue: (value: any) => any;
        getCurrency: (value: any, defaultCurrency: any) => any;
        newValue: (amount: any, currency: any) => {
            amount: any;
            currency: any;
        };
    };
    string: {
        getValue: (value: any) => any;
        getCurrency: (value: any, defaultCurrency: any) => any;
        newValue: (amount: any, currency: any) => string;
    };
    number: {
        getValue: (value: any) => any;
        getCurrency: (value: any, defaultCurrency: any) => any;
        newValue: (amount: any) => any;
    };
    "gw-rest-string": {
        getValue: (value: any) => any;
        getCurrency: (_: any, defaultCurrency: any) => any;
        newValue: (amount: any) => string;
    };
    "gw-rest-object": {
        getValue: (value: any) => any;
        getCurrency: (value: any, defaultCurrency: any) => any;
        newValue: (amount: any, currency: any) => {
            amount: string;
            currency: any;
        } | undefined;
    };
};
/**
 * The `FormattedCurrency` component is used to render a formatted currency value.
 *
 * @type {React.FC<PropTypes.InferProps<typeof formattedCurrencyPropTypes>>}
 */
export const FormattedCurrency: React.FC<PropTypes.InferProps<typeof formattedCurrencyPropTypes>>;
import PropTypes from "prop-types";
import React from "react";
declare namespace formattedCurrencyPropTypes {
    export const amount: PropTypes.Requireable<NonNullable<string | number | null | undefined>>;
    export const currency: PropTypes.Requireable<string>;
    export const currencyDisplay: PropTypes.Requireable<string>;
    export const showFractions: PropTypes.Requireable<boolean>;
    export const showGrouping: PropTypes.Requireable<boolean>;
    export { currencyValueShape as value };
    export { intlMessageShape as placeholder };
}
import { currencyValueShape } from "@jutro/prop-types/src/currencyValueShape";
import { intlMessageShape } from "@jutro/prop-types/src/intlMessageShape";
export {};
