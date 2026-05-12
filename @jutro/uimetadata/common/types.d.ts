export declare const metadataTypes: {
    readonly ACTION: "action";
    readonly ELEMENT: "element";
    readonly CONTAINER: "container";
    readonly FIELD: "field";
    readonly ITERABLE: "iterable";
    readonly LAYOUT: "layout";
    readonly COMPONENT: "component";
};
/**
 * returns component metadata type
 */
export declare const getComponentMetadataType: (component: React.ElementType & {
    metadataType?: string;
}, content: unknown) => string | undefined;
