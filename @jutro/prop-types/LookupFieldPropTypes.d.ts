import type { Requireable } from 'react';
import { IntlMessageShape } from './intlMessageShape';
export type LookupOptionType = {
    type: string;
    icon: string;
    displayName: IntlMessageShape;
    className?: string;
};
export declare const lookupOptionTypeShape: Requireable<LookupOptionType>;
