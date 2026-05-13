import React from 'react';
import { DateValue, JutroDate } from '../../../types';
type Section = keyof JutroDate;
export type UseDateMaskValueOptions = {
    order: Array<Section>;
    separator?: string;
    inputRef: React.MutableRefObject<HTMLInputElement | null>;
    onChange: (key: Section | null, val?: number) => void;
};
export type UseDateMaskValueSignature = (options: UseDateMaskValueOptions) => {
    sectionAnnouncer: string | undefined;
    getInputValue: () => string;
    setInputValue: (dateValue: DateValue) => void;
    selectSection: (section?: Section) => void;
    clearSection: (moveCarret: boolean) => void;
    moveToNextSection: () => void;
    moveToPreviousSection: () => void;
    onChangeEvent: (event: React.ChangeEvent<HTMLInputElement>) => void;
    onKeyPressEvent: (event: React.KeyboardEvent<HTMLInputElement>) => void;
    onClickEvent: (event: React.MouseEvent<HTMLInputElement>) => void;
};
/**
 * Function to handle the date mask value.
 *
 * options.order - the order of the date sections.
 * options.separator - the separator between the date sections.
 * options.inputRef - the input element ref.
 * options.onChange - the function to handle the change.
 *
 * Returns:
 *
 * sectionAnnouncer - a11y description of the current selected section.
 * getInputValue - returns formatted to mask value.
 * setInputValue - set the value of the input (param must be a JutroDate).
 * selectSection - select the current section.
 * clearSection - clear current section.
 * moveToNextSection - move to the next section.
 * moveToPreviousSection - move to the previous section.
 * onChangeEvent - onChange event handler.
 * onKeyPressEvent - onKeyPress event handler.
 * onClickEvent - onClick event handler.
 */
export declare const useDateMaskValue: UseDateMaskValueSignature;
export {};
