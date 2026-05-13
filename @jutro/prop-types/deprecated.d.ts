/**
 * deprecated component property
 * @param {Function} validator
 * @param {string} [droppedTargetVersion] - version when property will be removed
 * @param {string} [additionalInfo] - additional message for deprecated property
 * @param {string} [ignoredValue=undefined] - possibly ignored value, e.g. the one used internally as a default
 *
 * @returns {PropTypes.Validator} propType
 */
export function deprecated(validator: Function, droppedTargetVersion?: string | undefined, additionalInfo?: string | undefined, ...ignoredValues: any[]): PropTypes.Validator<any>;
/**
 * deprecate all properties
 * @param {object} validators Object of prop validaors
 * @param {string} [droppedTargetVersion] - version when property will be removed
 * @param {string} [additionalInfo] - additional message for deprecated property
 * @param {string} [ignoredValue=undefined] - possibly ignored value, e.g. the one used internally as a default
 *
 * @returns {object} Object of deprecated prop validators
 */
export function deprecateAll(validators: object, droppedTargetVersion?: string | undefined, additionalInfo?: string | undefined, ...ignoredValues: any[]): object;
/**
 * Reset warning messages for specific component
 *
 * @param {string} [component]
 */
export function resetDeprecatedWarnings(component?: string | undefined): void;
export const JUTRO_WARNING_PREFIX: "JUTRO DEPRECATION WARNING";
export function oneOfWithDeprecations(allowedItems: string[] | Readonly<string[]>, deprecatedItems: string[] | Readonly<string[]>, version: string): PropTypes.Requireable<any>;
import PropTypes from "prop-types";
