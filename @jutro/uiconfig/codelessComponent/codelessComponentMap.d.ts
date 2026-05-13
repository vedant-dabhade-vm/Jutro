import PropTypes from 'prop-types';
import { defineCodelessComponent } from './defineCodelessComponent';
import type { Metadata } from './types';
type ComponentMap = {
    [name: string]: ReturnType<typeof defineCodelessComponent>;
};
type PropTypesMap = Record<string, PropTypes.Validator<unknown>>;
export declare const extractCodelessComponentMap: (metadata: Metadata, propTypesMap?: PropTypesMap) => ComponentMap;
export declare const registerCodelessComponents: (metadata: Metadata, propTypesMap?: PropTypesMap) => void;
export {};
