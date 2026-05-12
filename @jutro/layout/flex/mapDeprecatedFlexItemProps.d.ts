import type { AlignSelfValues, FlexItemProps } from './types';
type MappedFlexItemProps = Omit<FlexItemProps, 'alignSelf'> & {
    alignSelf?: AlignSelfValues;
};
export declare const mapDeprecatedFlexItemProps: (props: FlexItemProps) => MappedFlexItemProps;
export {};
