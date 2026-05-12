import React from 'react';
import type { ReactElement } from 'react';
import type { Translator } from '@jutro/locale';
import type { IntlMessageShape } from '@jutro/prop-types';
type CustomTitleFunc = (translator?: Translator) => ReactElement;
export type LogoTitleProps = {
    /**
     * Src for the logo image
     */
    src?: string;
    /**
     * Alternative text for the logo if the image does not exist
     */
    alt?: IntlMessageShape;
    /**
     * Title as string, intl message, or func
     */
    title?: IntlMessageShape | CustomTitleFunc;
    /**
     * Title rendered by a callback
     */
    renderTitle?: CustomTitleFunc;
    /**
     * Custom class names
     */
    className?: string;
    /**
     * Custom class name for the logo
     */
    logoClassName?: string;
    /**
     * Custom class name for the title
     */
    titleClassName?: string;
};
/**
 * LogoTitle
 */
export declare const LogoTitle: React.FC<LogoTitleProps>;
export {};
