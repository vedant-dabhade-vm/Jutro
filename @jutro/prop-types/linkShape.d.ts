import React, { Requireable, WeakValidationMap } from 'react';
import type { History } from 'history';
import { IntlMessageShape } from './intlMessageShape';
export declare const historyPropTypes: React.Requireable<History<unknown>>;
export type LinkPropTypes = {
    label: IntlMessageShape;
    onClick?: (event: React.SyntheticEvent) => void;
    href?: IntlMessageShape;
};
export declare const linkPropTypes: WeakValidationMap<LinkPropTypes>;
export declare const linkShape: Requireable<LinkPropTypes>;
