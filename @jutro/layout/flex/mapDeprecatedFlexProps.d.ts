import type { AlignContentValues, AlignItemsValues, FlexProps, JustifyContentValues } from './types';
type MappedFlexProps = Omit<FlexProps, 'alignItems' | 'alignContent' | 'justifyContent'> & {
    alignItems?: AlignItemsValues;
    alignContent?: AlignContentValues;
    justifyContent?: JustifyContentValues;
};
export declare const mapDeprecatedFlexProps: (props: FlexProps) => MappedFlexProps;
export {};
