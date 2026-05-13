import { AxiosInstance } from 'axios';
import { OpenAPIV3 } from 'openapi-types';
import { JSONSchemaGW } from '@digitalsdk/internal';
import { ProductConfig, ProductTemplate } from '../types';
export default class SdkRestClient {
    restClient: AxiosInstance;
    constructor(targetAppURL: string);
    private api;
    private authApi;
    getOpenApiSchemas(domain: string, productFilter?: string[]): Promise<OpenAPIV3.Document>;
    private mergeOpenApiSchemas;
    getAllProductsAndEditions(username: string, password: string, productFilter?: string[]): Promise<ProductConfig[]>;
    getProductTemplates(username: string, password: string, productFilter?: string[]): Promise<ProductTemplate[]>;
    getEntitySchemas(username: string, password: string, product?: string | null, editionName?: string): Promise<JSONSchemaGW>;
    getSupportedLanguages(username: string, password: string): Promise<{
        code: string;
        priority: number;
    }[]>;
    getISVersion(): Promise<string | undefined>;
}
