import React from 'react';
import PropTypes from 'prop-types';
import { FieldComponent } from '../../FieldComponent/FieldComponent_DEPRECATED';
import { fieldIconPropTypes } from '../../FieldComponent/FieldIcon_DEPRECATED';
import { Time } from './types';
type TimeFormat = '12h' | '24h';
type FieldPropTypes = PropTypes.InferProps<typeof FieldComponent.propTypes>;
type FieldIconPropTypes = PropTypes.InferProps<typeof fieldIconPropTypes>;
export type TimeFieldPropTypes = FieldPropTypes & FieldIconPropTypes & {
    /**
     * Time to display
     */
    value?: Time;
    /**
     * Min time
     */
    min?: Time | boolean;
    /**
     * Max time
     */
    max?: Time | boolean;
    /**
     * Time intervals for input preselected values
     */
    timeIntervals?: number;
    /**
     * Time format
     */
    timeFormat?: TimeFormat;
    isInitiallyOpen?: boolean;
};
export declare const TimeField: React.FC<TimeFieldPropTypes>;
export {};
