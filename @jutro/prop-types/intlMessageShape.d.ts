import { WeakValidationMap } from 'react';
import PropTypes from 'prop-types';
export type IntlMessageObject = {
    id?: string;
    defaultMessage?: string;
    args?: Record<string, string>;
};
export declare const intlMessageObject: WeakValidationMap<IntlMessageObject>;
export type IntlMessageShape = string | IntlMessageObject;
/**
 * Default PropTypes shape for l10n props
 */
export declare const intlMessageShape: PropTypes.Requireable<IntlMessageShape>;
