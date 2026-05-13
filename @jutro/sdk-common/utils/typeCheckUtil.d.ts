import { BulkResponses, GetListResponse, GetResponse, PatchResponse, PostListResponse, PostResponse, PutListResponse, PutResponse } from '../types';
export declare function isGetResponse(value: GetResponse | GetListResponse | unknown): value is GetResponse;
export declare function isPatchResponse(value: PatchResponse | unknown): value is GetResponse;
export declare function isGetListResponse(value: GetResponse | GetListResponse | unknown): value is GetListResponse;
export declare function isPostResponse(value: PostResponse | PostListResponse | unknown): value is PostResponse;
export declare function isPostListResponse(value: PostResponse | PostListResponse | unknown): value is PostListResponse;
export declare function isPutResponse(value: PutResponse | PutListResponse | unknown): value is PutResponse;
export declare function isPutListResponse(value: PutResponse | PutListResponse | unknown): value is PutListResponse;
export declare function isBulkResponses(value: BulkResponses | unknown): value is BulkResponses;
