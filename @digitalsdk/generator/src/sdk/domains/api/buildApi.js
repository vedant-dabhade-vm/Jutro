"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildActionMap = exports.buildClientAPIs = exports.generateAPIs = exports.buildAPIsAndAssociatedTypes = void 0;
const fs_extra_1 = require("fs-extra");
const lodash_1 = require("lodash");
const path_1 = require("path");
const fileUtils_1 = require("../../../utils/fileUtils");
const loggingUtil_1 = require("../../../utils/loggingUtil");
const apiQueryTypes_ts_1 = require("../types/templates/apiQueryTypes-ts");
const reportUtils_1 = require("../utils/reportUtils");
const class_ts_1 = require("./templates/class-ts");
const create_ts_1 = require("./templates/create-ts");
const createDocument_ts_1 = require("./templates/createDocument-ts");
const delete_ts_1 = require("./templates/delete-ts");
const get_ts_1 = require("./templates/get-ts");
const getArray_ts_1 = require("./templates/getArray-ts");
const getList_ts_1 = require("./templates/getList-ts");
const patch_ts_1 = require("./templates/patch-ts");
const patchDocument_ts_1 = require("./templates/patchDocument-ts");
const post_ts_1 = require("./templates/post-ts");
const postArray_ts_1 = require("./templates/postArray-ts");
const postList_ts_1 = require("./templates/postList-ts");
const buildApiHelper_1 = require("./buildApiHelper");
const buildAPIsAndAssociatedTypes = (schemasDirPath, outputDirPath, supportedDomains, target) => {
    let generationReport = [];
    supportedDomains.forEach(domainName => {
        const schemaPath = (0, path_1.join)(schemasDirPath, `${domainName}.openapi.json`);
        if ((0, fs_extra_1.existsSync)(schemaPath)) {
            const schemaFile = JSON.parse((0, fs_extra_1.readFileSync)(schemaPath, { encoding: 'utf8' }));
            const typesDirectory = (0, path_1.join)(outputDirPath, domainName, 'types');
            (0, fileUtils_1.createDirectory)(typesDirectory);
            (0, apiQueryTypes_ts_1.generateApiQueryFile)(typesDirectory, schemaFile, domainName);
            generationReport = [
                ...generationReport,
                ...generateAPIs(domainName, schemaFile, outputDirPath, target, typesDirectory),
            ];
        }
        else {
            throw Error(`schema file not found for ${domainName}`);
        }
    });
    return generationReport;
};
exports.buildAPIsAndAssociatedTypes = buildAPIsAndAssociatedTypes;
const generateAPIs = (domainName, schema, outputDirPath, target, typesDirectory) => {
    let generationReport = [];
    const sourceInfo = {
        domainName,
        importedTypes: [],
        generateBatchSimplified: false,
    };
    const apiFileName = `${domainName}Api`;
    const [generatedMethods, urlPath, functionSummary] = buildClientAPIs(domainName, schema, target, typesDirectory);
    if (functionSummary.length > 0) {
        const generateBatchRequestSimplified = functionSummary.find(summary => summary.functionName === 'batchRequest');
        if (generateBatchRequestSimplified) {
            sourceInfo.generateBatchSimplified = true;
            functionSummary.push({
                functionName: 'BatchRequestSimplified',
                method: 'post',
                resourceType: `BatchRequestWith${(0, lodash_1.upperFirst)(domainName)}TypedSubRequests`,
                optionType: 'BatchRequestOptions',
                responseType: 'BatchResponse',
                allowForCompositeApi: false,
            });
        }
        const totalTypesToImport = [...functionSummary];
        const actionMap = buildActionMap(totalTypesToImport);
        const uniqueTypesToImport = (0, reportUtils_1.generateUniqueImportedTypeArray)(totalTypesToImport);
        const outputAPIDir = (0, path_1.join)(outputDirPath, domainName, 'api');
        (0, fileUtils_1.createDirectory)(outputAPIDir);
        (0, class_ts_1.generateApiClassFile)({
            destinationDirPath: outputAPIDir,
            apiFileName,
            typesToImport: uniqueTypesToImport,
            methods: generatedMethods,
            domainName,
            urlPath,
            actionMap,
            generateBatchSimplified: !!generateBatchRequestSimplified,
        });
        sourceInfo.importedTypes = totalTypesToImport;
        generationReport = [...generationReport, sourceInfo];
        (0, loggingUtil_1.logGreen)(`File ${apiFileName}.ts successfully created`);
    }
    else {
        (0, loggingUtil_1.logYellow)(`File ${apiFileName}.ts was not generated because it contains no functions`);
    }
    return generationReport;
};
exports.generateAPIs = generateAPIs;
const buildClientAPIs = (domainName, schemaFile, target, typesDirectory) => {
    let generatedMethods = '';
    let functionSummary = [];
    let urlPath = [];
    // extract the url path + version e.g: "account/v1"
    /* istanbul ignore else */
    if (schemaFile.servers) {
        urlPath = (0, lodash_1.words)(schemaFile.servers[0].url, /(?<=rest\/).+/g);
    }
    let paths = [];
    /* istanbul ignore else */
    if (schemaFile.openapi) {
        const pathKeys = Object.keys(schemaFile.paths);
        paths = pathKeys;
    }
    paths.forEach(pathKey => {
        const pathInfo = schemaFile.paths[pathKey];
        const pathInfos = (0, buildApiHelper_1.detectPathMethods)(pathInfo, schemaFile);
        pathInfos.forEach(pathMethod => {
            const { allowForCompositeApi, method, successCode, resourceType, docType, } = pathMethod;
            if (method === 'get') {
                const { generatedMethod, importsForMethod } = (0, buildApiHelper_1.generateOpenapiTypesAndFunction)({
                    target,
                    schemaFile,
                    pathInfo,
                    resourceType,
                    path: pathKey,
                    docType: undefined,
                    method: 'get',
                    responseNum: successCode,
                    messages: {
                        responseDesc1: 'The ',
                        responseDesc2: ' matching the ID',
                    },
                    apiFunctionGeneratorCallback: get_ts_1.getApiFunction,
                    typesDirectory,
                    domainName,
                    isList: undefined,
                });
                generatedMethods += generatedMethod;
                if (importsForMethod) {
                    functionSummary = [
                        ...functionSummary,
                        Object.assign(Object.assign({}, importsForMethod), { allowForCompositeApi }),
                    ];
                }
            }
            if (method === 'getList') {
                if (resourceType) {
                    const listRequestTemplates = [
                        getArray_ts_1.getArrayApiFunction,
                        getList_ts_1.getListApiFunction,
                    ];
                    listRequestTemplates.forEach(template => {
                        const { generatedMethod, importsForMethod } = (0, buildApiHelper_1.generateOpenapiTypesAndFunction)({
                            target,
                            schemaFile,
                            pathInfo,
                            resourceType,
                            path: pathKey,
                            docType: undefined,
                            method: 'get',
                            responseNum: successCode,
                            messages: { responseDesc1: 'Matching ' },
                            apiFunctionGeneratorCallback: template,
                            typesDirectory,
                            domainName,
                            isList: true,
                        });
                        generatedMethods += generatedMethod;
                        if (importsForMethod) {
                            const modifierImportsForMethod = importsForMethod;
                            if (template === getList_ts_1.getListApiFunction) {
                                modifierImportsForMethod.functionName = `${modifierImportsForMethod.functionName}List`;
                                modifierImportsForMethod.method = `${modifierImportsForMethod.method}List`;
                            }
                            functionSummary = [
                                ...functionSummary,
                                Object.assign(Object.assign({}, modifierImportsForMethod), { allowForCompositeApi }),
                            ];
                        }
                    });
                }
            }
            if (method === 'post') {
                const { generatedMethod, importsForMethod } = (0, buildApiHelper_1.generateOpenapiTypesAndFunction)({
                    target,
                    schemaFile,
                    pathInfo,
                    resourceType,
                    path: pathKey,
                    docType,
                    method: 'post',
                    responseNum: successCode,
                    messages: {
                        requestDesc1: 'Attributes to pass into this operation (',
                        requestDesc2: ')',
                        responseDesc1: 'The details for the ',
                        responseDesc2: ' changed by this action',
                        includedDescMsg: 'and the inclusions to update or create additional elements',
                    },
                    apiFunctionGeneratorCallback: post_ts_1.postApiFunction,
                    typesDirectory,
                    domainName,
                    isList: undefined,
                });
                generatedMethods += generatedMethod;
                if (importsForMethod) {
                    functionSummary = [
                        ...functionSummary,
                        Object.assign(Object.assign({}, importsForMethod), { allowForCompositeApi }),
                    ];
                }
            }
            if (method === 'postList') {
                if (resourceType) {
                    const listRequestTemplates = [
                        postArray_ts_1.postArrayApiFunction,
                        postList_ts_1.postListApiFunction,
                    ];
                    listRequestTemplates.forEach(template => {
                        const { generatedMethod, importsForMethod } = (0, buildApiHelper_1.generateOpenapiTypesAndFunction)({
                            target,
                            schemaFile,
                            pathInfo,
                            resourceType,
                            path: pathKey,
                            docType,
                            method: 'post',
                            responseNum: successCode,
                            messages: {
                                requestDesc1: 'Attributes to pass into this operation (',
                                requestDesc2: ')',
                                responseDesc1: 'Matching ',
                            },
                            apiFunctionGeneratorCallback: template,
                            typesDirectory,
                            domainName,
                            isList: true,
                        });
                        generatedMethods += generatedMethod;
                        if (importsForMethod) {
                            const modifierImportsForMethod = importsForMethod;
                            if (template === postList_ts_1.postListApiFunction) {
                                modifierImportsForMethod.functionName = `${modifierImportsForMethod.functionName}List`;
                                modifierImportsForMethod.method = `${modifierImportsForMethod.method}List`;
                            }
                            functionSummary = [
                                ...functionSummary,
                                Object.assign(Object.assign({}, modifierImportsForMethod), { allowForCompositeApi }),
                            ];
                        }
                    });
                }
            }
            if (method === 'postCreate') {
                const { generatedMethod, importsForMethod } = (0, buildApiHelper_1.generateOpenapiTypesAndFunction)({
                    target,
                    schemaFile,
                    pathInfo,
                    resourceType,
                    path: pathKey,
                    docType,
                    method: 'post',
                    responseNum: successCode,
                    messages: {
                        requestDesc1: 'The details of the ',
                        requestDesc2: ' to create',
                        responseDesc1: 'The details for the newly-created ',
                        includedDescMsg: 'and the inclusions to update or create additional elements',
                    },
                    apiFunctionGeneratorCallback: docType
                        ? createDocument_ts_1.createDocumentApiFunction
                        : create_ts_1.createApiFunction,
                    typesDirectory,
                    domainName,
                    isList: undefined,
                });
                generatedMethods += generatedMethod;
                if (importsForMethod) {
                    functionSummary = [
                        ...functionSummary,
                        Object.assign(Object.assign({}, importsForMethod), { allowForCompositeApi }),
                    ];
                }
            }
            if (method === 'patch') {
                const { generatedMethod, importsForMethod } = (0, buildApiHelper_1.generateOpenapiTypesAndFunction)({
                    target,
                    schemaFile,
                    pathInfo,
                    resourceType,
                    path: pathKey,
                    docType,
                    method: 'patch',
                    responseNum: successCode,
                    messages: {
                        requestDesc1: 'The change delta of the ',
                        requestDesc2: ' to update',
                        responseDesc1: 'The details for the updated ',
                        includedDescMsg: 'and the inclusions to update or create additional elements',
                    },
                    apiFunctionGeneratorCallback: docType
                        ? patchDocument_ts_1.patchDocumentApiFunction
                        : patch_ts_1.patchApiFunction,
                    typesDirectory,
                    domainName,
                    isList: undefined,
                });
                generatedMethods += generatedMethod;
                if (importsForMethod) {
                    functionSummary = [
                        ...functionSummary,
                        Object.assign(Object.assign({}, importsForMethod), { allowForCompositeApi }),
                    ];
                }
            }
            if (method === 'delete') {
                const { generatedMethod, importsForMethod } = (0, buildApiHelper_1.generateOpenapiTypesAndFunction)({
                    target,
                    schemaFile,
                    pathInfo,
                    resourceType,
                    path: pathKey,
                    docType: undefined,
                    method: 'delete',
                    responseNum: successCode,
                    messages: {
                        requestDesc1: 'The details of the ',
                        requestDesc2: ' to delete',
                        responseDesc1: 'The details for the deleted ',
                    },
                    apiFunctionGeneratorCallback: delete_ts_1.deleteApiFunction,
                    typesDirectory,
                    domainName,
                    isList: undefined,
                });
                generatedMethods += generatedMethod;
                if (importsForMethod) {
                    functionSummary = [
                        ...functionSummary,
                        Object.assign(Object.assign({}, importsForMethod), { allowForCompositeApi }),
                    ];
                }
            }
        });
    });
    return [generatedMethods, urlPath, functionSummary];
};
exports.buildClientAPIs = buildClientAPIs;
const buildActionMap = (totalTypesToImport) => {
    const actionMap = {};
    totalTypesToImport.forEach(typeToImport => {
        if (typeToImport.path &&
            typeToImport.method &&
            !typeToImport.functionName.includes('sync')) {
            if (actionMap[typeToImport.path]) {
                actionMap[typeToImport.path] = Object.assign(Object.assign({}, actionMap[typeToImport.path]), { [typeToImport.method]: typeToImport.functionName });
            }
            else {
                actionMap[typeToImport.path] = {
                    [typeToImport.method]: typeToImport.functionName,
                };
            }
        }
    });
    return actionMap;
};
exports.buildActionMap = buildActionMap;
