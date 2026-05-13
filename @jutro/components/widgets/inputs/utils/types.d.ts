import React from 'react';
import { RenderOptions, RenderResult } from '@jutro/test';
import { FieldComponentProps } from '../FieldComponent/types';
export type BaseProps = FieldComponentProps;
export type ArrayTwoOrMore<T> = {
    0: T;
    1: T;
} & Array<T>;
export type MetaIncorrectValues = {
    noIncorrectValues: true;
} | {
    noIncorrectValues?: false;
    incorrectFieldValues: Array<string>;
};
export type TestFn = (testName: string, testImpl: () => void) => void;
export type Meta<Props extends BaseProps> = MetaIncorrectValues & {
    name: string;
    component: React.ComponentType<Props>;
    /**
     * All required props for Component, which are not part of FieldComponent props set have to be passed here.
     * Props from FieldComponent might also be passed (but all required ones are provided by test suite itself).
     */
    defaultProps?: Omit<Props, keyof BaseProps> & Partial<BaseProps>;
    testsToSkip?: string[];
    /**
     * List of tests only to be executed
     * Can not use on CI - will throw an error
     */
    only?: string[];
    /**
     * Allows to replace default test implementation with a custom one
     */
    getTestOverrides?: (meta: DescribeMeta<Props>) => Record<string, () => void>;
    /**
     * Array with at least two correct values for given field
     */
    fieldValues: ArrayTwoOrMore<Props['value']>;
    /**
     * Function that returns all "control" elements for the field.
     * If no control is found, throw an error.
     */
    getControls?: () => HTMLElement[];
    /**
     * Function that changes field's value
     * @param controls all "control" elements returned from getControls function
     * @param value new value for the field
     */
    changeValue?: (controls: HTMLElement[], value: Props['value']) => Promise<void>;
    /**
     * Convert value to value that user see
     */
    getRenderedValue?: (value: Props['value']) => string;
    /**
     * List of suffixes for id and data-testid for components with multiple inputs/controls.
     * If there is only one control, do not specify this array.
     */
    controlIdSuffixes?: string[];
    /**
     * Function to specify the expected value to receive when onValueChange is triggered.
     * Default implementation returns the original value passed.
     */
    expectedValueOnValueChange?: (value: Props['value']) => typeof value | string | object;
    /**
     * Additional, field specific tests to be executed together with the common ones.
     */
    additionalTests?: AdditionalTests<Props>;
    /**
     * Additional options passed to render function.
     */
    renderOptions?: RenderOptions;
};
export type AdditionalTests<Props extends BaseProps> = {
    accessibleDisabledTests?: (meta: DescribeMeta<Props>) => Record<string, () => void>;
};
export type DescribeMeta<Props extends BaseProps> = Omit<Meta<Props>, 'testToSkip' | 'only'> & Required<Pick<Meta<Props>, 'getControls' | 'changeValue' | 'getRenderedValue' | 'controlIdSuffixes' | 'expectedValueOnValueChange'>> & {
    getFieldElement: <P = BaseProps>(props: Partial<P> | undefined) => React.ReactElement;
    renderField: <P = BaseProps>(props: Partial<P>) => RenderResult;
    rerenderField: <P = BaseProps>(props: Partial<P>, rerender: RenderResult['rerender']) => void;
    incorrectFieldValues: Props['value'][];
};
