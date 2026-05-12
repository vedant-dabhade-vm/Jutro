export type MetadataObject = {
    readonly type?: string;
};
export type CodelessComponentDefinition = MetadataObject & {
    readonly type: 'component';
    readonly name: string;
};
export type Metadata = CodelessComponentDefinition | {
    [key: string]: MetadataObject;
};
