import PropTypes from 'prop-types';
export type CurrencyValueShape = number | string | {
    amount?: number | string;
    currency?: string;
};
export declare const currencyValueShape: PropTypes.Requireable<NonNullable<string | number | PropTypes.InferProps<{
    amount: PropTypes.Requireable<NonNullable<string | number | null | undefined>>;
    currency: PropTypes.Requireable<string>;
}> | null | undefined>>;
