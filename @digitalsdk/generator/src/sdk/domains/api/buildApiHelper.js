"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.isAllowedFunction = exports.buildGeneralizedPath = exports.resolveReference = exports.resolveDataAttributesReference = exports.generateMethodUrl = exports.generateOpenapiTypesAndFunction = exports.getParamsList = exports.detectPathMethods = void 0;
const handlebars_1 = require("handlebars");
const lodash_1 = require("lodash");
const loggingUtil_1 = require("../../../utils/loggingUtil");
const typesUtil_1 = require("../types/typesUtil");
const schemaUtils_1 = require("../utils/schemaUtils");
const functionBlockList_json_1 = __importDefault(require("./functionBlockList.json"));
const getSuccessResourceReference = (method, pathInfo, successCode) => {
    const ref = (0, lodash_1.get)(pathInfo, `${method}.responses.${successCode}.content['application/json'].schema.$ref`);
    return ref;
};
const resolveReference = (ref, schemaFile) => {
    if (!ref) {
        return {};
    }
    const refPath = ref.substring(2).replace(/\//g, '.');
    return (0, lodash_1.get)(schemaFile, refPath);
};
exports.resolveReference = resolveReference;
const resolveReferenceComponent = (ref, schemaFile) => {
    const componentRef = ref
        ? ref.substring('#/components/schemas/'.length)
        : undefined;
    return componentRef && resolveReference(ref, schemaFile)
        ? componentRef
        : undefined;
};
const getParamsList = (pathParams, schemaFile, paramInfoIn) => {
    if (!pathParams || (0, lodash_1.isEmpty)(schemaFile)) {
        return [];
    }
    const paramsList = pathParams.reduce((list, value) => {
        const paramInfo = (isReferenceObject(value)
            ? resolveReference(value.$ref, schemaFile)
            : value);
        if (paramInfo.in === paramInfoIn) {
            if (paramInfo.schema && isSchemaObject(paramInfo.schema)) {
                const paramType = mapParameterToType(paramInfo.schema);
                const safeParamType = new handlebars_1.SafeString((0, schemaUtils_1.sanitizeSchemaName)(paramType));
                list.push({
                    name: (0, schemaUtils_1.sanitizeSchemaName)(paramInfo.name),
                    description: paramInfo.description,
                    type: safeParamType,
                });
            }
        }
        return list;
    }, []);
    return paramsList;
};
exports.getParamsList = getParamsList;
const mapParameterToType = (schema) => {
    switch (schema.type) {
        case 'string':
            return 'string';
        case 'array':
            return `Array<${mapParameterToType(schema.items)}>`;
        case 'integer':
            return 'number';
        case 'number':
            return 'number';
        default:
            return 'object';
    }
};
const generateMethodUrl = (path) => {
    const url = path.replace(/{([^}]+)}/g, (_, partParam) => {
        const cleanedParam = (0, schemaUtils_1.sanitizeSchemaName)(partParam);
        return `\${${cleanedParam}}`;
    });
    return url;
};
exports.generateMethodUrl = generateMethodUrl;
const resolveDataAttributesReference = (ref, schemaFile) => {
    if (!ref) {
        return undefined;
    }
    let precedentType = resolveReference(ref, schemaFile);
    let dataRef = ref;
    while ((0, lodash_1.get)(precedentType, 'properties.data.$ref') ||
        (0, lodash_1.get)(precedentType, 'properties.data.items.$ref')) {
        // @ts-ignore-next-line
        dataRef = (0, lodash_1.get)(precedentType, 'properties.data.$ref');
        if (!dataRef) {
            // @ts-ignore-next-line
            dataRef = (0, lodash_1.get)(precedentType, 'properties.data.items.$ref');
        }
        precedentType = resolveReference(dataRef, schemaFile);
    }
    const attrRef = (0, lodash_1.get)(precedentType, 'properties.attributes.$ref');
    if (!attrRef) {
        return undefined;
    }
    // @ts-ignore-next-line
    const attrType = attrRef.slice(attrRef.lastIndexOf('/') + 1);
    return attrType;
};
exports.resolveDataAttributesReference = resolveDataAttributesReference;
const generateType = (reference, schemaFile, typeDirectory) => {
    var _a, _b, _c;
    const schema = (_b = (_a = schemaFile.components) === null || _a === void 0 ? void 0 : _a.schemas) === null || _b === void 0 ? void 0 : _b[reference];
    if (schema && typeDirectory) {
        (0, typesUtil_1.generateTypescriptInterfaceFileForSchema)({
            schemaName: reference,
            schema: schema,
            otherSchemas: (_c = schemaFile.components) === null || _c === void 0 ? void 0 : _c.schemas,
            destinationDirPath: typeDirectory,
        });
    }
};
const resolveIncludedReference = (ref, schemaFile) => {
    if (!ref) {
        return '';
    }
    let precedentType = resolveReference(ref, schemaFile);
    let includedRef;
    while ((0, lodash_1.get)(precedentType, 'properties.included.$ref')) {
        includedRef = (0, lodash_1.get)(precedentType, 'properties.included.$ref');
        // @ts-ignore-next-line
        precedentType = resolveReference(includedRef, schemaFile);
    }
    if (!includedRef) {
        return '';
    }
    // @ts-ignore-next-line
    const includedType = includedRef.slice(includedRef.lastIndexOf('/') + 1);
    return includedType;
};
const checkIfListRequest = (successResponseRef, schemaFile) => {
    if (successResponseRef) {
        const resolvedReference = resolveReference(successResponseRef, schemaFile);
        return (resolvedReference.properties !== undefined &&
            'count' in resolvedReference.properties &&
            'data' in resolvedReference.properties);
    }
    return false;
};
/**
 * Check paths for `x-gw-allowForCompositeApi` property and if present, return the value.
 * Otherwise, return "true" by default
 *
 * @param {string} method associated with path
 * @param {OpenAPIV3.PathItemObject} pathInfo information
 * @returns {boolean} boolean value to indicate if the request is allowed or disallowed for composite API
 */
const checkAllowForCompositeApi = (method, pathInfo) => (0, lodash_1.get)(pathInfo, `${method}.x-gw-allowForCompositeApi`) !== undefined
    ? (0, lodash_1.get)(pathInfo, `${method}.x-gw-allowForCompositeApi`)
    : true;
const detectPathMethods = (pathInfo, schemaFile) => {
    var _a;
    const methods = Object.keys(pathInfo).filter(method => method !== 'parameters');
    const methodInfos = [];
    if (methods.includes('get')) {
        const method = 'get';
        const successCode = '200';
        const successResponseRef = getSuccessResourceReference(method, pathInfo, successCode);
        const allowForCompositeApi = checkAllowForCompositeApi(method, pathInfo);
        const methodInfo = {
            method,
            successCode,
            resourceType: resolveDataAttributesReference(successResponseRef, schemaFile),
            allowForCompositeApi,
            docType: (0, lodash_1.get)(pathInfo, 'get.requestBody.content["multipart/form-data"]'),
        };
        if (checkIfListRequest(successResponseRef, schemaFile)) {
            methodInfo.method = 'getList';
        }
        methodInfos.push(methodInfo);
    }
    if (methods.includes('post')) {
        const originalMethod = 'post';
        const method = (0, lodash_1.get)(pathInfo, 'post.responses["201"]') && ((_a = pathInfo.post) === null || _a === void 0 ? void 0 : _a.requestBody)
            ? 'postCreate'
            : originalMethod;
        const successCode = (0, lodash_1.get)(pathInfo, 'post.responses["201"]')
            ? '201'
            : '200';
        const successResponseRef = getSuccessResourceReference(originalMethod, pathInfo, successCode);
        const allowForCompositeApi = checkAllowForCompositeApi(method, pathInfo);
        const methodInfo = {
            method,
            successCode,
            resourceType: resolveDataAttributesReference(successResponseRef, schemaFile),
            allowForCompositeApi,
            docType: (0, lodash_1.get)(pathInfo, 'post.requestBody.content["multipart/form-data"]'),
        };
        if (checkIfListRequest(successResponseRef, schemaFile)) {
            methodInfo.method = 'postList';
        }
        methodInfos.push(methodInfo);
    }
    if (methods.includes('patch')) {
        const method = 'patch';
        const successCode = '200';
        const successResponseRef = getSuccessResourceReference(method, pathInfo, successCode);
        const allowForCompositeApi = checkAllowForCompositeApi(method, pathInfo);
        const methodInfo = {
            method,
            successCode,
            resourceType: resolveDataAttributesReference(successResponseRef, schemaFile),
            allowForCompositeApi,
            docType: (0, lodash_1.get)(pathInfo, 'patch.requestBody.content["multipart/form-data"]'),
        };
        methodInfos.push(methodInfo);
    }
    if (methods.includes('delete')) {
        const method = 'delete';
        const successCode = '204';
        const successResponseRef = getSuccessResourceReference(method, pathInfo, successCode);
        const allowForCompositeApi = checkAllowForCompositeApi(method, pathInfo);
        const methodInfo = {
            method,
            successCode,
            resourceType: resolveDataAttributesReference(successResponseRef, schemaFile),
            allowForCompositeApi,
            docType: (0, lodash_1.get)(pathInfo, 'delete.requestBody.content["multipart/form-data"]'),
        };
        methodInfos.push(methodInfo);
    }
    return methodInfos;
};
exports.detectPathMethods = detectPathMethods;
const generateOpenapiTypesAndFunction = ({ target, schemaFile, pathInfo, resourceType, path, docType, method, responseNum, messages, apiFunctionGeneratorCallback, typesDirectory, domainName, isList = false, }) => {
    let generatedMethod = '';
    const { parameters: pathParams = [] } = pathInfo;
    let includeWrapper = true;
    let includeUnWrapper = true;
    const { operationId: rawOperationId } = pathInfo[method];
    let importsForMethod;
    if (rawOperationId &&
        isAllowedFunction(target, domainName, rawOperationId)) {
        const operationId = (0, schemaUtils_1.sanitizeSchemaName)(rawOperationId);
        importsForMethod = {
            functionName: operationId,
            method,
        };
        const { description, parameters: optsPathParams, requestBody, responses, 'x-gw-resourceType': xGwResourceType, 'x-gw-childResourceType': xGwChildResourceType, } = pathInfo[method];
        // process method/operation params
        const methodParams = getParamsList(pathParams.length ? pathParams : optsPathParams, schemaFile, 'path');
        // process request body
        let requestRef = (0, lodash_1.get)(requestBody, 'content.application/json.schema.$ref');
        if (!requestRef) {
            requestRef = (0, lodash_1.get)(requestBody, 'content.multipart/form-data.schema.properties.metadata.$ref');
        }
        let optsParams;
        let optsParamsRequired = false;
        if (optsPathParams) {
            optsParamsRequired = optsPathParams.some(param => param.in === 'query' && param.required === true);
            // Duplicated logic from the query type generation.
            // This is really just to prevent a breaking change. If we can change the type names then this will be simplified:
            const concatOperation = `${(0, lodash_1.upperFirst)(operationId)}Request` ===
                (requestRef === null || requestRef === void 0 ? void 0 : requestRef.replace('#/components/schemas/', '')) ||
                Object.keys((0, lodash_1.get)(requestBody, 'content', {})).length > 1;
            optsParams = (0, schemaUtils_1.sanitizeSchemaName)(`${(0, lodash_1.upperFirst)(operationId)}${concatOperation ? 'Operation' : ''}`);
        }
        let requestType = resolveDataAttributesReference(requestRef, schemaFile);
        // @ts-ignore-next-line
        const includedType = resolveIncludedReference(requestRef, schemaFile);
        if (!requestType && !includedType) {
            // @ts-ignore-next-line
            requestType = resolveReferenceComponent(requestRef, schemaFile);
            includeWrapper = !requestType;
        }
        let requestInfo;
        if (requestBody && requestType) {
            requestInfo = {
                name: (0, lodash_1.camelCase)(requestType),
                description: `${!(0, lodash_1.isEmpty)(messages.requestDesc1) ? messages.requestDesc1 : ''}${requestType}${!(0, lodash_1.isEmpty)(messages.requestDesc2) ? messages.requestDesc2 : ''}`,
                type: (0, schemaUtils_1.sanitizeSchemaName)(requestType),
                required: requestBody.required,
            };
            importsForMethod.argumentType = (0, schemaUtils_1.sanitizeSchemaName)(requestType);
            generateType(requestType, schemaFile, typesDirectory);
        }
        let includedRequestInfo;
        if (requestBody && includedType) {
            includedRequestInfo = {
                name: (0, lodash_1.camelCase)(includedType),
                description: !(0, lodash_1.isEmpty)(messages.includedDescMsg)
                    ? messages.includedDescMsg
                    : '',
                type: (0, schemaUtils_1.sanitizeSchemaName)(includedType),
            };
            importsForMethod.includedType = (0, schemaUtils_1.sanitizeSchemaName)(includedType);
            generateType(includedType, schemaFile, typesDirectory);
        }
        // process response bodys
        const responseRef = (0, lodash_1.get)(responses === null || responses === void 0 ? void 0 : responses[responseNum], 'content.application/json.schema.$ref') ||
            (0, lodash_1.get)(responses === null || responses === void 0 ? void 0 : responses['200'], 'content.application/json.schema.$ref');
        let responseType;
        if (!isList) {
            responseType = resolveDataAttributesReference(responseRef, schemaFile);
            if (!responseType) {
                responseType = resolveReferenceComponent(
                // @ts-ignore-next-line
                responseRef, schemaFile);
                includeUnWrapper = false;
            }
        }
        else {
            // @ts-ignore-next-line
            responseType = responseRef === null || responseRef === void 0 ? void 0 : responseRef.split('/').pop();
        }
        if (!responseType && (responses === null || responses === void 0 ? void 0 : responses['204'])) {
            responseType = 'boolean';
        }
        if (responseType) {
            importsForMethod.responseType = (0, schemaUtils_1.sanitizeSchemaName)(responseType); // was false though?
            if (optsParams) {
                importsForMethod.optionType = `${(0, schemaUtils_1.sanitizeSchemaName)(optsParams)}Options`;
            }
            generateType(responseType, schemaFile, typesDirectory);
        }
        if (resourceType) {
            importsForMethod.resourceType = (0, schemaUtils_1.sanitizeSchemaName)(resourceType);
        }
        const responseInfo = ((responses === null || responses === void 0 ? void 0 : responses[responseNum]) && responseNum !== '204') ||
            (responses === null || responses === void 0 ? void 0 : responses['200'])
            ? {
                description: `${messages.responseDesc1 ? messages.responseDesc1 : ''}${responseType}${messages.responseDesc2 ? messages.responseDesc2 : ''}`,
                type: (0, schemaUtils_1.sanitizeSchemaName)(responseType),
                unwrap: includeUnWrapper,
            }
            : {
                description: `Results of this action`,
                type: 'boolean',
                unwrap: false,
            };
        if (responseType) {
            const sinceVersion = pathInfo[method]['x-gw-sinceVersion'];
            generatedMethod += '\n';
            generatedMethod += apiFunctionGeneratorCallback({
                domainName,
                methodName: operationId,
                methodPath: `${method.toUpperCase()} ${path}`,
                methodUrl: generateMethodUrl(path),
                methodParams,
                description,
                responseInfo,
                requestInfo,
                includedRequestInfo,
                resourceType,
                optsParams,
                optsParamsRequired,
                docType,
                includeWrapper,
                isList,
                sinceVersion,
            });
            importsForMethod['x-gw-resourceType'] = xGwResourceType;
            importsForMethod['x-gw-childResourceType'] = xGwChildResourceType;
            importsForMethod.path = buildGeneralizedPath(path);
        }
        else {
            (0, loggingUtil_1.logWarn)(`${responseType} does not exist in schema file. Skipping ${operationId} function`);
        }
    }
    return {
        generatedMethod,
        importsForMethod,
    };
};
exports.generateOpenapiTypesAndFunction = generateOpenapiTypesAndFunction;
const buildGeneralizedPath = (path) => {
    const parts = path.split('/');
    const newParts = parts.map(part => (part.startsWith('{') ? '*' : part));
    return newParts.join('/');
};
exports.buildGeneralizedPath = buildGeneralizedPath;
const isAllowedFunction = (target, domainName, operationId) => {
    var _a, _b;
    const functionBlockList = functionBlockList_json_1.default;
    return !((_b = (_a = functionBlockList[target]) === null || _a === void 0 ? void 0 : _a[domainName]) === null || _b === void 0 ? void 0 : _b.includes(operationId));
};
exports.isAllowedFunction = isAllowedFunction;
function isReferenceObject(value) {
    return '$ref' in value;
}
function isSchemaObject(value) {
    return 'type' in value;
}
