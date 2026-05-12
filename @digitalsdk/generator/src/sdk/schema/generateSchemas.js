"use strict";
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.addProductAndLinePropertiesToSchemas = exports.generate = exports.generateLineSummaryFiles = exports.generateEditions = exports.generateSchemas = void 0;
const fs_extra_1 = require("fs-extra");
const path_1 = require("path");
const loggingUtil_1 = require("../../utils/loggingUtil");
const jobLines_ts_1 = require("./templates/jobLines-ts");
const LOBmanifest_json_1 = require("./templates/LOBmanifest-json");
const schema_ts_1 = require("./templates/schema-ts");
const subSchemaIndex_ts_1 = require("./templates/subSchemaIndex-ts");
const generateAjvFunctions_1 = require("./validation/generateAjvFunctions");
const jobLinesUtils_1 = require("./jobLinesUtils");
const generateSchemas = (entitySchemaReports, config, workspaceOutputDirectory) => {
    const { name, disableSchemaGeneration } = config;
    if (!disableSchemaGeneration) {
        const sdkSchemaReport = entitySchemaReports[name];
        const rawSchemas = readRawSchemas(sdkSchemaReport);
        (0, loggingUtil_1.logGreen)(`Generating schema for configuration ${name} in directory: ${workspaceOutputDirectory}`);
        let editionsGenerated;
        if (sdkSchemaReport.products) {
            editionsGenerated = (0, exports.generateEditions)(sdkSchemaReport.products, workspaceOutputDirectory, rawSchemas);
            (0, exports.generateLineSummaryFiles)(rawSchemas, workspaceOutputDirectory, editionsGenerated);
        }
        (0, exports.generate)(rawSchemas, workspaceOutputDirectory);
        return { rawSchemas, editionsGenerated };
    }
    return undefined;
};
exports.generateSchemas = generateSchemas;
const generateEditions = (entitySchemaReportProducts, workspaceOutputDirectory, rawSchemas) => Object.entries(entitySchemaReportProducts).reduce((editionWithSchemasAcc, [productName, product]) => {
    var _a;
    const editionWithSchemas = ((_a = product === null || product === void 0 ? void 0 : product.editions) !== null && _a !== void 0 ? _a : []).reduce((editionsAcc, edition) => {
        var _a;
        const coverageGroupSchemas = Object.entries((_a = rawSchemas.definitions) !== null && _a !== void 0 ? _a : {}).reduce((acc, [schemaName, schemaValue]) => {
            var _a;
            if (schemaName.endsWith('_Coverages') &&
                ((_a = schemaValue['x-gw-owningProducts']) === null || _a === void 0 ? void 0 : _a.find(owningProduct => owningProduct.id === productName))) {
                return Object.assign(Object.assign({}, acc), { [schemaName]: schemaValue });
            }
            return acc;
        }, {});
        const editionSchemas = JSON.parse((0, fs_extra_1.readFileSync)(edition.path).toString());
        const editionAndCoverageGroupSchemas = Object.assign(Object.assign({}, editionSchemas), { definitions: Object.assign(Object.assign({}, coverageGroupSchemas), editionSchemas.definitions) });
        const schemaPath = (0, path_1.join)(workspaceOutputDirectory, 'schema', 'products', productName, edition.editionName);
        (0, loggingUtil_1.logGreen)(`Generating schema for product ${productName} in directory: ${schemaPath}`);
        (0, exports.generate)(editionAndCoverageGroupSchemas, schemaPath, rawSchemas, edition.editionName);
        return [
            ...editionsAcc,
            {
                schemas: editionAndCoverageGroupSchemas.definitions,
                product: productName,
                editionName: edition.editionName,
            },
        ];
    }, []);
    return [...editionWithSchemasAcc, ...editionWithSchemas];
}, []);
exports.generateEditions = generateEditions;
const generateValidationFunctions = (schemaData, allBaseSchemas, schemaValidationDirectory, editionName) => {
    if (schemaData.definitions && allBaseSchemas.definitions) {
        (0, generateAjvFunctions_1.generateAjvFunctions)(schemaData.definitions, allBaseSchemas.definitions, schemaValidationDirectory, editionName);
    }
};
const generateSchemaFiles = (schemaData, schemaDirectory, rawSchemas) => {
    if (schemaData.definitions) {
        const subSchemaDirectory = (0, path_1.join)(schemaDirectory, 'schemas');
        (0, fs_extra_1.mkdirSync)(subSchemaDirectory, { recursive: true });
        (0, schema_ts_1.writeSchemaFiles)(subSchemaDirectory, schemaData.definitions, rawSchemas);
        (0, subSchemaIndex_ts_1.writeSubSchemaIndexFile)(subSchemaDirectory, schemaData.definitions);
    }
};
const generateLineSummaryFiles = (schemaData, outputDirectory, editions) => {
    if (schemaData.definitions) {
        const jobLinesSummary = (0, jobLinesUtils_1.generateJobLinesSummary)(schemaData.definitions, editions);
        (0, LOBmanifest_json_1.generateLobManifestFile)(outputDirectory, jobLinesSummary);
        (0, jobLines_ts_1.generateJobLinesType)(outputDirectory, jobLinesSummary);
    }
};
exports.generateLineSummaryFiles = generateLineSummaryFiles;
const generate = (schemaData, outputDirectory, rawSchemas, editionName) => {
    const schemaDirectory = (0, path_1.join)(outputDirectory, 'schema');
    // create schema directory inside the sdk external output directory
    (0, fs_extra_1.mkdirSync)(schemaDirectory, { recursive: true });
    const schemaValidationDirectory = (0, path_1.join)(schemaDirectory, 'validation');
    (0, fs_extra_1.mkdirSync)(schemaValidationDirectory, { recursive: true });
    const schemaForRef = rawSchemas !== null && rawSchemas !== void 0 ? rawSchemas : schemaData;
    generateValidationFunctions(schemaData, schemaForRef, schemaValidationDirectory, editionName);
    generateSchemaFiles(schemaData, schemaDirectory, rawSchemas);
};
exports.generate = generate;
const readRawSchemas = (entitySchemaReport) => {
    var _a;
    const mainSchemaData = JSON.parse((0, fs_extra_1.readFileSync)(entitySchemaReport.path).toString());
    const productSchemaDatas = Object.values((_a = entitySchemaReport === null || entitySchemaReport === void 0 ? void 0 : entitySchemaReport.products) !== null && _a !== void 0 ? _a : {}).map(product => JSON.parse((0, fs_extra_1.readFileSync)(product.path).toString()));
    const mergedSchemas = mergeProductSchemasIntoRawSchemas(mainSchemaData, productSchemaDatas);
    return (0, exports.addProductAndLinePropertiesToSchemas)(mergedSchemas);
};
const mergeProductSchemasIntoRawSchemas = (mainSchemaData, productSchemaDatas) => {
    var _a;
    const { definitions } = mainSchemaData, rest = __rest(mainSchemaData, ["definitions"]);
    const mergedDefinitions = productSchemaDatas.reduce((acc, productSchema) => (Object.assign(Object.assign({}, acc), productSchema.definitions)), (_a = mainSchemaData.definitions) !== null && _a !== void 0 ? _a : {});
    return Object.assign(Object.assign({}, rest), { definitions: mergedDefinitions });
};
const addProductAndLinePropertiesToSchemas = (productSchemas) => {
    const { definitions } = productSchemas, rest = __rest(productSchemas, ["definitions"]);
    const schemasToUpdate = Object.values(definitions !== null && definitions !== void 0 ? definitions : {}).reduce((acc, schema) => {
        var _a, _b, _c;
        const lineRef = schema === null || schema === void 0 ? void 0 : schema['x-gw-owningPolicyLine'];
        const productsRef = schema === null || schema === void 0 ? void 0 : schema['x-gw-owningProducts'];
        if (lineRef) {
            const coverageGroup = (_a = schema === null || schema === void 0 ? void 0 : schema['x-gw-coverages']) === null || _a === void 0 ? void 0 : _a.$ref;
            if (coverageGroup) {
                const coverageGroupSchemaName = getSchemaNameFromRef(coverageGroup);
                const coverageGroupSchema = (_b = productSchemas === null || productSchemas === void 0 ? void 0 : productSchemas.definitions) === null || _b === void 0 ? void 0 : _b[coverageGroupSchemaName];
                const coverageSchemaRefs = Object.keys((_c = coverageGroupSchema === null || coverageGroupSchema === void 0 ? void 0 : coverageGroupSchema.properties) !== null && _c !== void 0 ? _c : {});
                const coverageSchemaNames = coverageSchemaRefs.map(ref => `${getSchemaNameFromRef(ref)}_Coverage`);
                const coveragesToUpdate = coverageSchemaNames.map(schemaName => ({
                    schemaToMap: schemaName,
                    lineRef,
                    productsRef,
                }));
                const scheduledItemSchemaNames = coverageSchemaNames.reduce((scheduledItemAcc, coverageSchemaName) => {
                    var _a;
                    const coverageSchema = (definitions !== null && definitions !== void 0 ? definitions : {})[coverageSchemaName];
                    if (coverageSchema) {
                        const scheduledItemRef = coverageSchema['x-gw-scheduledItems'] &&
                            getSchemaNameFromRef((_a = coverageSchema['x-gw-scheduledItems']) === null || _a === void 0 ? void 0 : _a.$ref);
                        if (scheduledItemRef) {
                            return [
                                ...scheduledItemAcc,
                                {
                                    schemaToMap: scheduledItemRef,
                                    lineRef,
                                    productsRef,
                                },
                            ];
                        }
                    }
                    return scheduledItemAcc;
                }, []);
                return [
                    ...acc,
                    {
                        lineRef,
                        productsRef,
                        schemaToMap: coverageGroupSchemaName,
                    },
                    ...coveragesToUpdate,
                    ...scheduledItemSchemaNames,
                ];
            }
        }
        return acc;
    }, []);
    const updatedSchemas = schemasToUpdate.reduce((acc, schemaToUpdate) => {
        const oldSchema = (definitions !== null && definitions !== void 0 ? definitions : {})[schemaToUpdate.schemaToMap];
        return Object.assign(Object.assign({}, acc), (oldSchema && {
            [schemaToUpdate.schemaToMap]: Object.assign(Object.assign({}, oldSchema), { 'x-gw-owningPolicyLine': schemaToUpdate.lineRef, 'x-gw-owningProducts': schemaToUpdate.productsRef }),
        }));
    }, {});
    return Object.assign(Object.assign({}, rest), { definitions: Object.assign(Object.assign({}, definitions), updatedSchemas) });
};
exports.addProductAndLinePropertiesToSchemas = addProductAndLinePropertiesToSchemas;
const getSchemaNameFromRef = (ref) => ref.replace('#/definitions/', '');
