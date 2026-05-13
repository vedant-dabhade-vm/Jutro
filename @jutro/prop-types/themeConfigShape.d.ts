import { WeakValidationMap } from 'react';
import PropTypes from 'prop-types';
export type ThemeConfigType = {
    name: string;
    prefix?: string;
    rootStyle?: string | Record<string, string>;
    dropTarget?: string;
};
export declare const themeConfigPropTypes: WeakValidationMap<ThemeConfigType>;
export declare const themeConfigShape: PropTypes.Requireable<PropTypes.InferProps<WeakValidationMap<ThemeConfigType>>>;
