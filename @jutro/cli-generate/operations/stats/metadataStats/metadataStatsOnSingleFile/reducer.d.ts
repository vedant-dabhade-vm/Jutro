import { ComponentPayloadType, MetadataReportShape } from '@jutro/types-cli';
declare const reducer: (state: MetadataReportShape, { payload, type, }: {
    payload?: ComponentPayloadType;
    type?: string | undefined;
}) => MetadataReportShape | string;
export { reducer };
