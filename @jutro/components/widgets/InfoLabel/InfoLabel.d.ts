import React from 'react';
import type { IntlMessageShape } from '@jutro/prop-types';
import type { IconType } from '../../internal/Icon/IconAdapter';
export type InfoLabelType = 'success' | 'error' | 'warning' | 'info' | 'neutral';
export type InfoLabelProps = {
    /**
     * The children elements to render inside the InfoLabel
     */
    children?: React.ReactNode | IntlMessageShape;
    /**
     * CSS class name for this component
     */
    className?: string;
    /**
     * The short-name of the optional Material icons
     */
    icon?: IconType;
    /**
     * Where the icon is placed relative to the text
     */
    iconPosition?: 'left' | 'right';
    /**
     * Component unique identifier
     * @deprecated since v10.1.0
     */
    id?: string;
    /**
     * Label message that is either a string or an object representing internationalized message ({id: `key`, defaultMessage: `default text`})
     * will be shown when children are not provided
     * @deprecated since v10.1.0
     */
    message?: IntlMessageShape;
    /**
     * Phrase allowing to set custom flavor (success, info, neutral, etc.)
     */
    type?: InfoLabelType;
};
export declare const availableInfoLabelTypes: InfoLabelType[];
/**
 * Displays an "InfoLabel" element with child components, such as text or images.
 */
export declare const InfoLabel: React.ForwardRefExoticComponent<InfoLabelProps & React.RefAttributes<unknown>>;
