declare const componentFilter: (componentsMapJSON: Record<string, unknown[]>) => (object: Record<string, string> | string) => boolean;
declare const customComponentFilter: (componentsMapJSON: Record<string, unknown[]>) => (object: Record<string, string> | string) => boolean;
declare const datatypeFilter: (componentsMapJSON: Record<string, unknown[]>) => (object: Record<string, string> | string) => boolean;
declare const metadataTypeFilter: (object: Record<string, string> | string) => boolean;
declare const metadataContentFeatureFilter: (key: string) => boolean;
declare const metadataContentLayoutFeatureFilter: (key: string) => boolean;
declare const classNameFilter: (object: Record<string, string> | string) => boolean;
declare const callbackFilter: (object: Record<string, string> | string) => string | boolean | undefined;
export { componentFilter, customComponentFilter, datatypeFilter, metadataTypeFilter, metadataContentFeatureFilter, metadataContentLayoutFeatureFilter, classNameFilter, callbackFilter, };
