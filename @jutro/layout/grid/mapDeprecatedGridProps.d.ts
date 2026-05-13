import type { GridProps, JUSTIFICATION_VALUES } from './types';
type JustifyPropWithoutDeprecations = (typeof JUSTIFICATION_VALUES)[number];
type MappedGridProps = Omit<GridProps, 'hgap' | 'vgap' | 'valignContent' | 'valignItems' | 'justifyContent' | 'justifyItems'> & {
    justifyContent: JustifyPropWithoutDeprecations;
    justifyItems: JustifyPropWithoutDeprecations;
};
export declare const mapDeprecatedGridProps: (props: GridProps) => MappedGridProps;
export {};
