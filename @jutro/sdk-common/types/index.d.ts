import { JSONSchema7, JSONSchema7Definition } from './jsonSchemaTypes';
export type { JSONSchema7, JSONSchema7Definition };
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type PostResponse = {
    data: ItemData;
};
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type BulkResponses = {
    responses?: Array<BulkResponse>;
    selections?: Array<BulkResponse>;
};
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type BulkResponse = {
    body?: {
        data: ItemData;
        links?: {
            [key: string]: LinkObject;
        };
    };
    [key: string]: unknown;
} | {
    body?: {
        data: ItemData[];
        links?: {
            [key: string]: LinkObject;
        };
    };
    [key: string]: unknown;
};
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type BulkResponseUnwrapped = {
    body?: Record<string, unknown>;
} | {
    body?: Record<string, unknown>[];
};
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type PatchResponse = {
    data: ItemData;
};
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type PutResponse = {
    data: ItemData;
};
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type GetResponse = {
    data: ItemData;
    included?: Included;
};
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type GetListResponse = {
    count: number;
    data: Array<ItemData>;
    included?: Included;
    links?: {
        [key: string]: LinkObject;
    };
    total?: number;
};
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type PostListResponse = {
    count: number;
    data: Array<ItemData>;
    included?: Included;
    links?: {
        [key: string]: LinkObject;
    };
    total?: number;
};
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type PutListResponse = {
    count: number;
    data: Array<ItemData>;
    included?: Included;
    links?: {
        [key: string]: LinkObject;
    };
    total?: number;
};
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type BodyData = Record<string, unknown> | BodyInit;
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type RestService = {
    get: (url: string, ...rest: any[]) => Promise<unknown>;
    post: (url: string, data: BodyData, optionOverrides?: Options | undefined) => Promise<unknown>;
    put: (url: string, data: BodyData, optionOverrides?: Options | undefined) => Promise<unknown>;
    patch: (url: string, data: BodyData, optionOverrides?: Options | undefined) => Promise<unknown>;
    delete: (url: string, ...rest: any[]) => Promise<unknown>;
};
/**
 * @deprecated
 */
export interface TokenStorage {
    tokenStorage: Record<string, string>;
    /**
     * Store the token of a given key
     *
     * @param {string} key - token key
     * @param {string} token - token
     */
    setAccessToken: (token: string) => void;
    /**
     * Return the current access token
     *
     * @returns {string} - the current access token
     */
    getAccessToken: () => string;
    /**
     * Removes all tokens from storage
     */
    clear: () => void;
    /**
     * Returns the expiry time of the token
     *
     * @returns {string} - the expiry time in the same format as within the token
     */
    getAccessTokenExpiry: () => string;
}
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type LinkObject = {
    href?: string;
    methods?: Array<string>;
};
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type LinksMap = {
    [key: string]: LinkObject;
};
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type RelatedCollection = {
    count?: number;
    data?: Array<SimpleReference>;
    total?: number;
};
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
type SimpleReference = {
    displayName?: string;
    id?: string;
    readonly jsonPath?: string;
    refid?: string;
    type?: string;
    uri?: string;
};
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type ISEntity = Record<string, unknown> & {
    id?: string;
    _checksum?: string;
    _actions?: string[];
    _related?: Record<string, Array<ISEntity>> | Record<string, ISEntity>;
};
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type ItemData = {
    attributes: Record<string, unknown>;
    checksum?: string;
    links?: {
        [key: string]: LinkObject;
    };
    related?: {
        [key: string]: RelatedCollection;
    };
};
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type ActionMap = Record<string, Record<string, string>> | undefined;
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type Included = Record<string, Array<ItemData>> | undefined;
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type Options = Record<string, unknown>;
/**
 * @deprecated
 */
export type Unwrapper = {
    (item: ItemData, included?: Included, actionMap?: ActionMap, createAction?: (links: LinksMap, actionMap: ActionMap) => string[] | undefined): ISEntity;
};
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type GenericInclusion = {
    [key: string]: Array<Record<string, unknown> & {
        uri?: string;
        method?: 'post' | 'patch';
        refid?: string;
    }>;
};
/**
 * @deprecated Should now be imported from `@digitalsdk/internal`
 */
export type WrappedGenericInclusion = {
    [key: string]: Array<{
        uri?: string;
        method?: 'post' | 'patch';
        refid?: string;
        attributes: Record<string, unknown>;
    }>;
};
