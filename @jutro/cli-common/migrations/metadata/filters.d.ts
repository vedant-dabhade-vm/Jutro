import { CreateFilterType, MetadataType } from '@jutro/types-cli';
export declare function createFilter({ type, component, datatype }: CreateFilterType, additionalFilterFn?: (metadata: MetadataType) => boolean): (metadata: MetadataType) => boolean;
