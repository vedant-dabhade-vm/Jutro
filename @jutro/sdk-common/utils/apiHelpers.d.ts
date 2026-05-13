import type { ActionMap, BulkResponse, BulkResponseUnwrapped, GenericInclusion, Included, ISEntity, LinksMap, Options, RelatedCollection, Unwrapper, WrappedGenericInclusion } from '../types';
/**
 * Handles unwrapping the response to the expected format
 * @deprecated Should now be imported from `@digitalsdk/internal`
 * @param {ItemData} item Response record
 * @param {Included} included Additional records included as part of the response
 * @param {ActionMap} actionMap Represents endpoint URL with available request methods and corresponding functions
 * @returns {ISEntity} Unwrapped response in the expected format
 */
export declare const unwrap: Unwrapper;
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export declare function createGenericAction(links: LinksMap): string[] | undefined;
export declare function getEntityNameFromHref(href: string[] | undefined): string | undefined;
export declare function unwrapRelated(unwrappedItem: ISEntity, related: {
    [key: string]: RelatedCollection;
}, included: Included, actionMap: ActionMap): ISEntity;
export declare function getSearchFromOpts(opts?: Options): string;
export declare const unwrapWithinArray: (wrappedElements: Array<BulkResponse>, unwrapper: Unwrapper) => Array<BulkResponseUnwrapped>;
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export declare const wrapInclusions: (inclusions: GenericInclusion) => WrappedGenericInclusion;
