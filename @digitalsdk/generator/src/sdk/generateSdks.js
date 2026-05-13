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
var __asyncValues = (this && this.__asyncValues) || function (o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateSdks = void 0;
const path_1 = require("path");
const codeQualityUtil_1 = require("../utils/codeQualityUtil");
const fileUtils_1 = require("../utils/fileUtils");
const handlebarsUtil_1 = require("../utils/handlebarsUtil");
const loggingUtil_1 = require("../utils/loggingUtil");
const pathUtil_1 = require("../utils/pathUtil");
const postGenerateUtil_1 = require("../utils/postGenerateUtil");
const preGenerateUtil_1 = require("../utils/preGenerateUtil");
const generateDomains_1 = require("./domains/generateDomains");
const entitySchemaTypesGenerator_1 = require("./domains/types/entitySchemaTypesGenerator");
const types_index_ts_1 = require("./domains/types/templates/types-index-ts");
const generateSchemas_1 = require("./schema/generateSchemas");
const domainEntityIndex_ts_1 = require("./templates/domainEntityIndex-ts");
const schemaManifest_json_1 = require("./templates/schemaManifest-json");
const sdkConfig_ts_1 = require("./templates/sdkConfig-ts");
const sdkIndex_ts_1 = require("./templates/sdkIndex-ts");
const sdkManifest_json_1 = require("./templates/sdkManifest-json");
const generateSdks = ({ dryRun, sdkConfigs, outputPath, jsonSchemaWithFieldsDynamicCalculation, }) => { var _a, sdkConfigs_1, sdkConfigs_1_1; return __awaiter(void 0, void 0, void 0, function* () {
    var _b, e_1, _c, _d;
    var _e;
    const startTime = new Date().getTime();
    if ((0, preGenerateUtil_1.isProxySet)()) {
        (0, loggingUtil_1.logWarn)(`THERE IS A LOCAL PROXY CONFIGURED ON YOUR MACHINE. THIS MAY CAUSE AN ISSUE. PLEASE REFER TO THE SDK DOCUMENTATION FOR MORE INFORMATION.`);
    }
    const outputModuleDir = outputPath || '.';
    (0, fileUtils_1.deleteFolder)((0, pathUtil_1.workspaceOutputDirPath)(outputModuleDir));
    (0, handlebarsUtil_1.setupHandleBars)();
    const productConfigs = yield (0, preGenerateUtil_1.getProductConfigs)({
        configs: sdkConfigs,
    });
    const languageConfigs = yield (0, preGenerateUtil_1.getPreferredLanguagesPerConfig)(sdkConfigs);
    yield (0, preGenerateUtil_1.fetchAllOpenApiSchema)(sdkConfigs, outputModuleDir);
    const entitySchemaReports = yield (0, preGenerateUtil_1.fetchAndWriteAllEntitySchemas)(sdkConfigs, productConfigs, outputModuleDir);
    try {
        for (_a = true, sdkConfigs_1 = __asyncValues(sdkConfigs); sdkConfigs_1_1 = yield sdkConfigs_1.next(), _b = sdkConfigs_1_1.done, !_b;) {
            _d = sdkConfigs_1_1.value;
            _a = false;
            try {
                const config = _d;
                yield (0, preGenerateUtil_1.validateISVersionSchemaCompatibility)(config);
                const supportedDomains = (0, preGenerateUtil_1.getSupportedDomains)(config.target);
                const tempSdkOutputPath = (0, path_1.join)((0, pathUtil_1.workspaceOutputDirPath)(outputModuleDir), config.name);
                (0, fileUtils_1.createDirectory)(tempSdkOutputPath);
                const schemasAndEditions = (0, generateSchemas_1.generateSchemas)(entitySchemaReports.entitySchemaReports, config, tempSdkOutputPath);
                (0, entitySchemaTypesGenerator_1.generateEntitySchemaTypes)({
                    sdkName: config.name,
                    target: config.target,
                    outputPath: outputModuleDir,
                    schemas: schemasAndEditions === null || schemasAndEditions === void 0 ? void 0 : schemasAndEditions.rawSchemas,
                });
                const { report, hasMultilineProducts } = yield (0, generateDomains_1.generateDomains)(outputModuleDir, tempSdkOutputPath, config, supportedDomains, schemasAndEditions === null || schemasAndEditions === void 0 ? void 0 : schemasAndEditions.rawSchemas, schemasAndEditions === null || schemasAndEditions === void 0 ? void 0 : schemasAndEditions.editionsGenerated, jsonSchemaWithFieldsDynamicCalculation);
                (0, types_index_ts_1.generateTypesIndexFiles)(report, tempSdkOutputPath);
                const domainEntitiesSummary = (0, postGenerateUtil_1.generateDomainEntitiesSummary)(report, tempSdkOutputPath, schemasAndEditions === null || schemasAndEditions === void 0 ? void 0 : schemasAndEditions.rawSchemas);
                (0, schemaManifest_json_1.generateSchemaManifestFile)(tempSdkOutputPath, domainEntitiesSummary);
                (0, domainEntityIndex_ts_1.generateEntityIndexFiles)(tempSdkOutputPath, domainEntitiesSummary);
                (0, sdkIndex_ts_1.generateIndexForSdk)(tempSdkOutputPath, config, entitySchemaReports.entitySchemaReports, hasMultilineProducts);
                (0, sdkConfig_ts_1.generateSdkConfigFile)(tempSdkOutputPath, config, entitySchemaReports.entitySchemaReports, languageConfigs[config.targetUrl], hasMultilineProducts);
                (0, sdkManifest_json_1.generateSdkManifest)(tempSdkOutputPath, config);
                yield (0, codeQualityUtil_1.runPrettierAndRemoveUnusedImportsSdkApi)((0, path_1.join)((0, pathUtil_1.workspaceOutputDirPath)(outputModuleDir), config.name), supportedDomains, entitySchemaReports.entitySchemaReports, config);
            }
            finally {
                _a = true;
            }
        }
    }
    catch (e_1_1) { e_1 = { error: e_1_1 }; }
    finally {
        try {
            if (!_a && !_b && (_c = sdkConfigs_1.return)) yield _c.call(sdkConfigs_1);
        }
        finally { if (e_1) throw e_1.error; }
    }
    /* istanbul ignore next */
    if (!dryRun) {
        for (const config of sdkConfigs) {
            const sdkDestinationDir = (0, path_1.join)(outputModuleDir, config.name);
            (0, fileUtils_1.deleteFolder)(sdkDestinationDir);
            (0, fileUtils_1.createDirectory)(sdkDestinationDir);
            (0, postGenerateUtil_1.moveFilesToOutput)((0, path_1.join)(sdkDestinationDir), (0, path_1.join)((0, pathUtil_1.workspaceOutputDirPath)(outputModuleDir), config.name));
        }
        (0, fileUtils_1.deleteFolder)((0, pathUtil_1.workspaceOutputDirPath)(outputModuleDir));
    }
    if (entitySchemaReports.errors && ((_e = entitySchemaReports.errors) === null || _e === void 0 ? void 0 : _e.length) > 0) {
        (0, loggingUtil_1.logError)('An error occurred while generating schemas. Please refer to the summary of errors below.');
        entitySchemaReports.errors.map(error => {
            if (error.errorMessage) {
                (0, loggingUtil_1.logError)(`${error.errorMessage}\n`);
            }
            return error.errorMessage;
        });
    }
    const elapsed = new Date().getTime() - startTime;
    (0, loggingUtil_1.log)(`Sdk Generation completed in: ${elapsed / 1000}s`);
    (0, loggingUtil_1.logGreenAnnouncement)('Sdk Generation Completed');
}); };
exports.generateSdks = generateSdks;
