import React from 'react';
import { SelectValue } from '../types';
/**
 * @typedef {Object} FilterHookReturnObject
 * @property {TValue[]} filteredOptions - array of filtered options
 * @property {function} onSearch - function that takes the onSearch input event
 * and filters the options based on it
 * @property {function} resetFilter - used to reset the filtering for options,
 * after using filteredOptions array resets to initial one
 * @property {function} onAddNew - function that adds new value to the internal
 * options array inside the hook and calls appendToSelection that is responsible
 * for selecting this new value inside the dropdown
 */
/**
 * Helper hook for filtering options based on user input.
 *
 * @param {TValue[]} initialOptions - initial list of options in component
 * @param {function} createNewValue - function for constructing value object
 * from string
 * @param {function} appendToSelection - callback that is responsible for
 * appending value to the controlled list of selected values
 *
 * @returns {FilterHookReturnObject} - helpers for filtering purposes:
 * filtered options array, onAddNew and onSearch function to be supplied
 * to component and resetFilter function
 */
export declare const useFilteredOptions: <TValue extends SelectValue = SelectValue>(initialOptions: TValue[], createNewValue?: ((value: string) => TValue) | undefined, appendToSelection?: ((value: TValue) => void) | undefined) => {
    filteredOptions: TValue[];
    onSearch: (event: React.ChangeEvent<HTMLInputElement>) => void;
    resetFilter: () => void;
    onAddNew: (newValue: string) => void;
};
