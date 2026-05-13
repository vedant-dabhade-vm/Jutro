import { JSONSchema7, JSONSchema7Definition } from './jsonSchemaTypes';
export type { JSONSchema7, JSONSchema7Definition };
export type PostResponse = {
    data: ItemData;
};
export type BulkResponses = {
    responses?: Array<BulkResponse>;
    selections?: Array<BulkResponse>;
};
export type BulkResponse = {
    body?: {
        data: ItemData;
        links?: {
            [key: string]: LinkObject;
        };
        included?: Included;
    };
    [key: string]: unknown;
} | {
    body?: {
        data: ItemData[];
        links?: {
            [key: string]: LinkObject;
        };
        included?: Included;
    };
    [key: string]: unknown;
};
export type BulkResponseUnwrapped = {
    body?: Record<string, unknown>;
} | {
    body?: Record<string, unknown>[];
};
export type PatchResponse = {
    data: ItemData;
};
export type PutResponse = {
    data: ItemData;
};
export type GetResponse = {
    data: ItemData;
    included?: Included;
};
export type GetListResponse = {
    count: number;
    data: Array<ItemData>;
    included?: Included;
    links?: {
        [key: string]: LinkObject;
    };
    total?: number;
};
export type PostListResponse = {
    count: number;
    data: Array<ItemData>;
    included?: Included;
    links?: {
        [key: string]: LinkObject;
    };
    total?: number;
};
export type PutListResponse = {
    count: number;
    data: Array<ItemData>;
    included?: Included;
    links?: {
        [key: string]: LinkObject;
    };
    total?: number;
};
export type BodyData = Record<string, unknown> | BodyInit;
export type RestService = {
    get: (url: string, ...rest: any[]) => Promise<unknown>;
    post: (url: string, data: BodyData, optionOverrides?: Options | undefined) => Promise<unknown>;
    put: (url: string, data: BodyData, optionOverrides?: Options | undefined) => Promise<unknown>;
    patch: (url: string, data: BodyData, optionOverrides?: Options | undefined) => Promise<unknown>;
    delete: (url: string, ...rest: any[]) => Promise<unknown>;
};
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
export type LinkObject = {
    href?: string;
    methods?: Array<string>;
};
export type LinksMap = {
    [key: string]: LinkObject;
};
export type RelatedCollection = {
    count?: number;
    data?: Array<SimpleReference>;
    total?: number;
};
type SimpleReference = {
    displayName?: string;
    id?: string;
    readonly jsonPath?: string;
    refid?: string;
    type?: string;
    uri?: string;
};
export type ISEntity = Record<string, unknown> & {
    id?: string;
    _checksum?: string;
    _actions?: string[];
    _related?: Record<string, Array<ISEntity>> | Record<string, ISEntity>;
};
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
export type ActionMap = Record<string, Record<string, string>> | undefined;
export type Included = Record<string, Array<ItemData>> | undefined;
export type Options = Record<string, unknown>;
export type Unwrapper = {
    (item: ItemData, included?: Included, actionMap?: ActionMap, createAction?: (links: LinksMap, actionMap: ActionMap) => string[] | undefined): ISEntity;
};
export type GenericInclusion = {
    [key: string]: Array<Record<string, unknown> & {
        uri?: string;
        method?: 'post' | 'patch';
        refid?: string;
    }>;
};
export type WrappedGenericInclusion = {
    [key: string]: Array<{
        uri?: string;
        method?: 'post' | 'patch';
        refid?: string;
        attributes: Record<string, unknown>;
    }>;
};
