import type { GridItemProps } from './types';
type MappedGridItemProps = Omit<GridItemProps, 'align'>;
export declare const mapDeprecatedGridItemProps: (props: GridItemProps) => MappedGridItemProps;
export {};
