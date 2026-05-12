import React from 'react';
import { IntlMessageShape } from '@jutro/prop-types';
type MessageProps = {
    skipNavMessage?: IntlMessageShape;
};
type SkipNavProps = {
    messageProps?: MessageProps;
    appName?: IntlMessageShape;
};
/**
 * Component providing a link to skip the navigation menu when focused.
 * Assumes that the application uses jutro header/main/footer layout.
 */
export declare const SkipNav: React.FC<SkipNavProps>;
export {};
