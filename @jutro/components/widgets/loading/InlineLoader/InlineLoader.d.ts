import React from 'react';
import type { WeakValidationMap } from 'react';
import type { IntlMessageShape } from '@jutro/prop-types';
import type { IconType } from '../../../internal/Icon/IconAdapter';
export type InlineLoaderProps = {
    /**
     * CSS class name for this component
     */
    className?: string;
    /**
     * Controls whether the Inline Loader is shown;
     * For boolean values, if `true` is passed then the Inline Loader is shown;
     * For Promise value(s), the Inline Loader will be shown until the promise has completed.
     */
    loading?: boolean | Promise<unknown> | Promise<unknown>[];
    /**
     * Icon component or icon name, for instance SearchIcon or `gw-search` to be used when executing trigger/promise
     * Note: icon name passed as a string is deprecated
     */
    loadingIcon?: IconType;
    /**
     *  The message shown when executing trigger/promise
     */
    loadingMessage?: IntlMessageShape;
    /**
     * Icon component or icon name, for instance SearchIcon or `gw-search` to be shown when execution trigger/promise is successfully resolved
     * Note: icon name passed as a string is deprecated
     */
    successIcon?: IconType;
    /**
     *  The message shown when execution trigger/promise is successfully done
     */
    successMessage?: IntlMessageShape;
};
/**
 * InlineLoader
 */
export declare const InlineLoader: React.FC<InlineLoaderProps>;
export declare const inlineLoaderPropTypes: WeakValidationMap<InlineLoaderProps>;
