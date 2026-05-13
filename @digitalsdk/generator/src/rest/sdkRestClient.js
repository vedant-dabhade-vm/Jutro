"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const axios_1 = __importDefault(require("axios"));
class SdkRestClient {
    constructor(targetAppURL) {
        this.restClient = axios_1.default.create({
            baseURL: targetAppURL,
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
            },
        });
    }
    api(url, config) {
        return this.restClient
            .get(url, config)
            .then((response) => response.data);
    }
    authApi(username, password, url) {
        const config = {
            auth: {
                username,
                password,
            },
        };
        return this.api(url, config);
    }
    getOpenApiSchemas(domain, productFilter) {
        return __awaiter(this, void 0, void 0, function* () {
            if (['job', 'policy'].includes(domain) && productFilter) {
                const productOpenapiPromises = productFilter.map((product) => __awaiter(this, void 0, void 0, function* () {
                    return this.api(`rest/${domain}/v1/openapi.json?enablePolymorphism=false&filterByUser=false&omitInclusions=false&prettyPrint=true&product=${product}`);
                }));
                const productOpenapi = yield Promise.all(productOpenapiPromises);
                const baselineOpenapi = yield this.api(`rest/${domain}/v1/openapi.json?enablePolymorphism=false&filterByUser=false&omitInclusions=false&prettyPrint=true`);
                return this.mergeOpenApiSchemas(productOpenapi, baselineOpenapi);
            }
            return this.api(`rest/${domain}/v1/openapi.json?enablePolymorphism=false&filterByUser=false&omitInclusions=false&prettyPrint=true`);
        });
    }
    mergeOpenApiSchemas(productOpenApi, baselineOpenapi) {
        return productOpenApi.reduce((acc, openapi) => {
            var _a;
            const { paths, components } = openapi;
            return Object.assign(Object.assign({}, acc), { paths: Object.assign(Object.assign({}, acc.paths), paths), components: Object.assign(Object.assign({}, acc.components), { schemas: Object.assign(Object.assign({}, (_a = acc.components) === null || _a === void 0 ? void 0 : _a.schemas), components === null || components === void 0 ? void 0 : components.schemas) }) });
        }, baselineOpenapi);
    }
    getAllProductsAndEditions(username, password, productFilter) {
        return __awaiter(this, void 0, void 0, function* () {
            const productsResponse = yield this.authApi(username, password, `rest/productdefinition/v1/products?include=editions`);
            return productsResponse.data.reduce((acc, product) => {
                var _a, _b, _c, _d;
                return [
                    ...acc,
                    ...(!productFilter ||
                        productFilter.includes(product.attributes.id)
                        ? [
                            {
                                productId: product.attributes.id,
                                editions: (_d = (_c = (_b = (_a = product.related) === null || _a === void 0 ? void 0 : _a.editions) === null || _b === void 0 ? void 0 : _b.data) === null || _c === void 0 ? void 0 : _c.map(edition => edition.id)) !== null && _d !== void 0 ? _d : [],
                                visualized: product.attributes.visualized,
                            },
                        ]
                        : []),
                ];
            }, []);
        });
    }
    getProductTemplates(username, password, productFilter) {
        return __awaiter(this, void 0, void 0, function* () {
            const productsResponse = yield this.authApi(username, password, `rest/productdefinition/v1/product-templates`);
            return productsResponse.data.reduce((acc, product) => [
                ...acc,
                ...(!productFilter ||
                    productFilter.includes(product.attributes.id)
                    ? [
                        {
                            id: product.attributes.id,
                            enabled: product.attributes.enabled,
                        },
                    ]
                    : []),
            ], []);
        });
    }
    getEntitySchemas(username, password, product, editionName) {
        return __awaiter(this, void 0, void 0, function* () {
            const config = {
                auth: {
                    username,
                    password,
                },
            };
            const withoutProductParam = product === null ? '&product=null' : '';
            const productParam = product
                ? `&inlineProductDefinition=true&product=${product}`
                : '';
            const editionParam = product && editionName
                ? `&editionCode=${editionName}&onlyReturnChangedSchemas=true`
                : '';
            const endpoint = `rest/common/v1/entity-schemas?inlineTypelists=true&prettyPrint=true${withoutProductParam}${productParam}${editionParam}&includeLocalizations=*all`;
            return this.api(endpoint, config);
        });
    }
    getSupportedLanguages(username, password) {
        return __awaiter(this, void 0, void 0, function* () {
            return (yield this.authApi(username, password, `rest/common/v1/typelists/LanguageType`)).data.attributes.typeKeys.map(language => ({
                code: language.code,
                priority: language.priority,
            }));
        });
    }
    getISVersion() {
        var _a;
        return __awaiter(this, void 0, void 0, function* () {
            const endpoint = `rest/common/v1/openapi.json`;
            const versionData = yield this.api(endpoint);
            return (_a = versionData === null || versionData === void 0 ? void 0 : versionData.info) === null || _a === void 0 ? void 0 : _a.version;
        });
    }
}
exports.default = SdkRestClient;
