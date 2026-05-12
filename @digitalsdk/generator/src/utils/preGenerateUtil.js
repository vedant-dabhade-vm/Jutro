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
exports.isProxySet = exports.isVersionSupported = exports.validateISVersionSchemaCompatibility = exports.getPreferredLanguagesPerConfig = exports.getPreferredLanguages = exports.getSupportedDomains = exports.getSuccessfulEntitySchemaRequest = exports.fetchAndWriteAllEntitySchemas = exports.getProductConfigs = exports.filterDisabledProducts = exports.fetchAllOpenApiSchema = void 0;
const axios_1 = __importDefault(require("axios"));
const fs_extra_1 = require("fs-extra");
const lodash_1 = require("lodash");
const path_1 = require("path");
const internal_1 = require("@digitalsdk/internal");
const sdkRestClient_1 = __importDefault(require("../rest/sdkRestClient"));
const loggingUtil_1 = require("../utils/loggingUtil");
const fileUtils_1 = require("./fileUtils");
const pathUtil_1 = require("./pathUtil");
const supportedDomainList_json_1 = __importDefault(require("./supportedDomainList.json"));
const fetchAllOpenApiSchema = (configs, outputPath) => __awaiter(void 0, void 0, void 0, function* () {
    const promises = configs.map((config) => __awaiter(void 0, void 0, void 0, function* () {
        const sdkRestService = new sdkRestClient_1.default(config.targetUrl);
        const supportedDomains = (0, exports.getSupportedDomains)(config.target);
        try {
            yield fetchAndSaveOpenApiSchemas(supportedDomains, sdkRestService, config, outputPath);
        }
        catch (error) {
            const errorMessage = getErrorMessage(error);
            throw new Error(errorMessage);
        }
    }));
    (0, loggingUtil_1.log)(`fetching ${promises.length} Openapi schemas`);
    yield Promise.all(promises);
    (0, loggingUtil_1.logGreen)('fetching Openapi schemas - Complete');
});
exports.fetchAllOpenApiSchema = fetchAllOpenApiSchema;
const fetchAndSaveOpenApiSchemas = (supportedDomains, sdkRestService, config, outputPath) => __awaiter(void 0, void 0, void 0, function* () {
    (0, fileUtils_1.createDirectory)((0, path_1.join)((0, pathUtil_1.workspaceTempSchemasDirPath)(outputPath), config.name));
    try {
        const schemaPromises = supportedDomains.map((domainName) => __awaiter(void 0, void 0, void 0, function* () {
            return ({
                domainName,
                openApi: yield sdkRestService.getOpenApiSchemas(domainName, config.pcProducts),
            });
        }));
        const openapiResults = yield Promise.all(schemaPromises);
        openapiResults.forEach(openapiResult => {
            (0, fs_extra_1.writeFileSync)((0, path_1.join)((0, pathUtil_1.workspaceTempSchemasDirPath)(outputPath), config.name, `${openapiResult.domainName}.openapi.json`), JSON.stringify(openapiResult.openApi, null, 2));
        });
    }
    catch (error) {
        const errorMessage = getErrorMessage(error);
        throw new Error(errorMessage);
    }
});
const filterDisabledProducts = (products, productTemplates) => products.filter(product => {
    const foundTemplate = productTemplates.find(template => template.id === product.productId);
    const visualizedProductEnabled = foundTemplate && foundTemplate.enabled;
    // installed product
    if (!product.visualized) {
        return !visualizedProductEnabled;
    }
    return visualizedProductEnabled;
});
exports.filterDisabledProducts = filterDisabledProducts;
const getProductConfigs = ({ configs, }) => __awaiter(void 0, void 0, void 0, function* () {
    const uniqueConfigs = configs.filter(config => config.target === 'PC' && !config.disableSchemaGeneration);
    try {
        const getProductPromises = uniqueConfigs.map((config) => __awaiter(void 0, void 0, void 0, function* () {
            const { targetUrl, pcProducts: productFilter } = config;
            const { username, password } = config.authCredentials;
            const sdkRestService = new sdkRestClient_1.default(targetUrl);
            const products = yield sdkRestService.getAllProductsAndEditions(username, password, productFilter);
            const productTemplates = yield sdkRestService.getProductTemplates(username, password, productFilter);
            return {
                targetUrl,
                products: (0, exports.filterDisabledProducts)(products, productTemplates),
            };
        }));
        (0, loggingUtil_1.log)('fetching product config');
        const result = yield Promise.all(getProductPromises);
        (0, loggingUtil_1.logGreen)('fetching product config - Complete');
        const productsForTargetUrls = result.reduce((acc, targetWithProducts) => (Object.assign(Object.assign({}, acc), { [targetWithProducts.targetUrl]: targetWithProducts.products })), {});
        return productsForTargetUrls;
    }
    catch (error) {
        const errorMessage = getErrorMessage(error);
        throw new Error(errorMessage);
    }
});
exports.getProductConfigs = getProductConfigs;
const flattenConfigs = (configs, productConfigs, outputPath) => {
    const entitySchemasWorkspace = (0, pathUtil_1.workspaceTempSchemasEntitiesDirPath)(outputPath);
    const configsWithSchema = configs.filter(config => !config.disableSchemaGeneration);
    return configsWithSchema.reduce((flatConfigsAcc, config) => {
        var _a, _b;
        const productsForTarget = (_a = productConfigs[config.targetUrl]) !== null && _a !== void 0 ? _a : [];
        const productsWithConfig = (_b = productsForTarget.map(product => ({
            config,
            productId: product.productId,
            outputPath: `${entitySchemasWorkspace}/${config.name}/${product.productId}/${config.name}Schema.json`,
        }))) !== null && _b !== void 0 ? _b : [];
        const editionsWithConfig = productsForTarget.reduce((editionsAcc, product) => {
            var _a;
            return [
                ...editionsAcc,
                ...((_a = product.editions.map(edition => ({
                    config,
                    productId: product.productId,
                    editionName: edition,
                    outputPath: `${entitySchemasWorkspace}/${config.name}/${product.productId}/${edition}/${edition}Schema.json`,
                }))) !== null && _a !== void 0 ? _a : []),
            ];
        }, []);
        return [
            ...flatConfigsAcc,
            Object.assign(Object.assign({ config }, (config.target === internal_1.Target.PC && { productId: null })), { outputPath: `${entitySchemasWorkspace}/${config.name}Schema.json` }),
            // generate for each product
            ...productsWithConfig,
            // generate for each edition
            ...editionsWithConfig,
        ];
    }, []);
};
const fetchAndWriteAllEntitySchemas = (configs, productConfigs, outputPath) => __awaiter(void 0, void 0, void 0, function* () {
    const flatConfigs = flattenConfigs(configs, productConfigs, outputPath);
    const fetchSchemaPromises = flatConfigs.map(flatConfig => fetchAndWriteSingleEntitiesSchema(flatConfig));
    (0, loggingUtil_1.log)(`fetching ${fetchSchemaPromises.length} entity-schemas`);
    const promiseResults = yield Promise.all(fetchSchemaPromises);
    const successfulResults = promiseResults
        .filter(r => r.success)
        .map(r => r.entitySchemaApiCallConfig);
    const errorMessages = promiseResults
        .filter(r => !r.success)
        .map(r => ({
        entitySchemaApiCallConfig: r.entitySchemaApiCallConfig,
        errorMessage: r.errorMessage,
    }));
    (0, loggingUtil_1.logGreen)('fetching entity-schemas - Complete');
    const reports = generateReports(successfulResults);
    return Object.assign({ entitySchemaReports: reports }, (errorMessages.length > 0 ? { errors: errorMessages } : null));
});
exports.fetchAndWriteAllEntitySchemas = fetchAndWriteAllEntitySchemas;
const getSuccessfulEntitySchemaRequest = (result) => result
    .filter(config => config.success)
    .map(config => config.entitySchemaApiCallConfig);
exports.getSuccessfulEntitySchemaRequest = getSuccessfulEntitySchemaRequest;
const generateReports = (flatConfigs) => {
    const reports = {};
    flatConfigs.forEach(({ editionName, productId, outputPath, config }) => {
        if (editionName) {
            const editionPath = `${config.name}.products.${productId}.editions`;
            const editionsArray = (0, lodash_1.get)(reports, editionPath, []);
            (0, lodash_1.set)(reports, editionPath, [
                ...editionsArray,
                {
                    path: outputPath,
                    editionName,
                },
            ]);
        }
        else if (productId) {
            (0, lodash_1.set)(reports, `${config.name}.products.${productId}.path`, outputPath);
        }
        else {
            (0, lodash_1.set)(reports, `${config.name}.path`, outputPath);
        }
    });
    return reports;
};
const fetchAndWriteSingleEntitiesSchema = (entitySchemaApiCallConfig) => __awaiter(void 0, void 0, void 0, function* () {
    const { productId, editionName, outputPath, config } = entitySchemaApiCallConfig;
    try {
        const { username, password } = config.authCredentials;
        const sdkRestService = new sdkRestClient_1.default(config.targetUrl);
        const entitySchema = yield sdkRestService.getEntitySchemas(username, password, productId, editionName);
        const directory = (0, path_1.parse)(outputPath).dir;
        (0, fileUtils_1.createDirectory)(directory);
        (0, fs_extra_1.writeFileSync)(outputPath, JSON.stringify(entitySchema, null, 2));
        return { entitySchemaApiCallConfig, success: true };
    }
    catch (error) {
        const errorMessage = `Error generating schema for product: ${productId} ${getErrorMessage(error)}`;
        (0, loggingUtil_1.logError)(`Error generating schema for product: ${productId} ${errorMessage}`);
        return { entitySchemaApiCallConfig, success: false, errorMessage };
    }
});
const getErrorMessage = (error) => {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y;
    if (axios_1.default.isAxiosError(error)) {
        const pcError = error;
        const errorMessage = ((_b = (_a = pcError.response) === null || _a === void 0 ? void 0 : _a.data) === null || _b === void 0 ? void 0 : _b.userMessage) || pcError.message;
        if (((_c = error.response) === null || _c === void 0 ? void 0 : _c.status) === 400 && (0, exports.isProxySet)()) {
            return `Calling request failed, there may be an issue with your local proxy. Please refer to the SDK documentation - status:${(_d = error.response) === null || _d === void 0 ? void 0 : _d.status} target: ${(_e = error.config) === null || _e === void 0 ? void 0 : _e.baseURL} url: ${(_f = error.config) === null || _f === void 0 ? void 0 : _f.url} error message: ${errorMessage}.`;
        }
        if (((_g = error.response) === null || _g === void 0 ? void 0 : _g.status) === 404) {
            return `Calling request failed, read the documentation on IS version compatibilty - status:${(_h = pcError.response) === null || _h === void 0 ? void 0 : _h.status} target: ${(_j = pcError.config) === null || _j === void 0 ? void 0 : _j.baseURL} error message: ${errorMessage}.`;
        }
        if (((_k = error.response) === null || _k === void 0 ? void 0 : _k.status) === 401) {
            return `Calling request failed, Authentication issue, check credentials - status:${(_l = pcError.response) === null || _l === void 0 ? void 0 : _l.status} target: ${(_m = pcError.config) === null || _m === void 0 ? void 0 : _m.baseURL} url: ${(_o = pcError.config) === null || _o === void 0 ? void 0 : _o.url} error message: ${errorMessage}.`;
        }
        // Internal PC error - could be a configuration issue
        if (((_p = error.response) === null || _p === void 0 ? void 0 : _p.status) === 502) {
            return `Calling request failed, refer to the SDK documentation for more information for status error - status:${(_q = pcError.response) === null || _q === void 0 ? void 0 : _q.status} target: ${(_r = pcError.config) === null || _r === void 0 ? void 0 : _r.baseURL} url: ${(_s = pcError.config) === null || _s === void 0 ? void 0 : _s.url} error message: ${errorMessage}.`;
        }
        // Unexpected status message
        if ((_t = error.response) === null || _t === void 0 ? void 0 : _t.status) {
            return `Calling request failed, please check your configuration and Target instance - status:${(_u = pcError.response) === null || _u === void 0 ? void 0 : _u.status} target: ${(_v = pcError.config) === null || _v === void 0 ? void 0 : _v.baseURL} url: ${(_w = pcError.config) === null || _w === void 0 ? void 0 : _w.url} error message: ${errorMessage}.`;
        }
        return `Calling request failed, please check your configuration and Target instance - target: ${(_x = error.config) === null || _x === void 0 ? void 0 : _x.baseURL} url: ${(_y = error.config) === null || _y === void 0 ? void 0 : _y.url} error message: ${error.message}.`;
    }
    if (error instanceof Error) {
        if (error.message) {
            return error.message;
        }
    }
    return JSON.stringify(error);
};
const getSupportedDomains = (target) => {
    if (process.env.SDK_TEST_MOCK_DOMAINS) {
        return process.env.SDK_TEST_MOCK_DOMAINS.split(',');
    }
    switch (target) {
        case internal_1.Target.PC: {
            return supportedDomainList_json_1.default.PC;
        }
        case internal_1.Target.CC: {
            return supportedDomainList_json_1.default.CC;
        }
        case internal_1.Target.BC: {
            return supportedDomainList_json_1.default.BC;
        }
        case internal_1.Target.CM: {
            return supportedDomainList_json_1.default.CM;
        }
        default: {
            throw new Error(`Error: The config's "Target" value to generate ${target} is unsupported. Exiting...`);
        }
    }
};
exports.getSupportedDomains = getSupportedDomains;
const getPreferredLanguages = (config) => {
    const { targetUrl, authCredentials } = config;
    const sdkRestService = new sdkRestClient_1.default(targetUrl);
    const { username, password } = authCredentials;
    return sdkRestService.getSupportedLanguages(username, password);
};
exports.getPreferredLanguages = getPreferredLanguages;
const getPreferredLanguagesPerConfig = (configs) => __awaiter(void 0, void 0, void 0, function* () {
    const promises = configs
        .filter(config => !config.disableSchemaGeneration)
        .map((config) => __awaiter(void 0, void 0, void 0, function* () {
        return ({
            [config.targetUrl]: yield (0, exports.getPreferredLanguages)(config),
        });
    }));
    const languageResult = yield Promise.all(promises);
    return languageResult.reduce((acc, result) => (Object.assign(Object.assign({}, acc), result)), {});
});
exports.getPreferredLanguagesPerConfig = getPreferredLanguagesPerConfig;
const validateISVersionSchemaCompatibility = (config) => __awaiter(void 0, void 0, void 0, function* () {
    if (!config.disableSchemaGeneration) {
        try {
            const sdkRestClient = new sdkRestClient_1.default(config.targetUrl);
            const versionPromise = yield sdkRestClient.getISVersion();
            if (!(0, exports.isVersionSupported)(versionPromise)) {
                (0, loggingUtil_1.logWarn)(`Warning: This InsuranceSuite version does not support schema generation. Please refer to the documentation for more information on InsuranceSuite compatibility. target: ${config.targetUrl}`);
            }
        }
        catch (error) {
            throw new Error(`Checking version of target failed. targetUrl: ${config.targetUrl}. Check your configuration. ${error}`);
        }
    }
});
exports.validateISVersionSchemaCompatibility = validateISVersionSchemaCompatibility;
const minimumSupportedVersion = '1.8.0';
const isVersionSupported = (version) => {
    if (version) {
        const currentVersionSplit = version.split('.');
        const minVersionSplit = minimumSupportedVersion.split('.');
        if (currentVersionSplit.length > 1 && minVersionSplit.length > 1) {
            const [major, minor] = currentVersionSplit;
            const [minMajor, minMinor] = minVersionSplit;
            if (Number.parseInt(major, 10) === Number.parseInt(minMajor, 10)) {
                return (Number.parseInt(minor, 10) >= Number.parseInt(minMinor, 10));
            }
            return Number.parseInt(major, 10) > Number.parseInt(minMajor, 10);
        }
    }
    return false;
};
exports.isVersionSupported = isVersionSupported;
const isProxySet = () => process.env.HTTPS_PROXY !== undefined ||
    process.env.https_proxy !== undefined ||
    process.env.HTTP_PROXY !== undefined ||
    process.env.http_proxy !== undefined;
exports.isProxySet = isProxySet;
