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
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateDomains = void 0;
const path_1 = require("path");
const pathUtil_1 = require("../../utils/pathUtil");
const buildApi_1 = require("./api/buildApi");
const apiIndex_ts_1 = require("./api/templates/apiIndex-ts");
const compositeApiSimplified_ts_1 = require("./api/templates/compositeApiSimplified-ts");
const schemasFunctionsIndex_ts_1 = require("./schema-functions/templates/schemasFunctionsIndex-ts");
const domainIndex_ts_1 = require("./templates/domainIndex-ts");
const composite_types_ts_1 = require("./types/templates/composite-types-ts");
const typesUtil_1 = require("./types/typesUtil");
const generateDomains = (outputModuleDir, tempSdkOutputPath, config, supportedDomains, rawSchemas, editionsGenerated, jsonSchemaWithFieldsDynamicCalculation) => __awaiter(void 0, void 0, void 0, function* () {
    const report = (0, buildApi_1.buildAPIsAndAssociatedTypes)((0, path_1.join)((0, pathUtil_1.workspaceTempSchemasDirPath)(outputModuleDir), config.name), tempSdkOutputPath, supportedDomains, config.target);
    yield (0, typesUtil_1.generateBatchSubRequestTypes)(tempSdkOutputPath, report);
    yield (0, composite_types_ts_1.generateCompositeSimplifiedRequestTypes)(tempSdkOutputPath, report);
    (0, compositeApiSimplified_ts_1.generateCompositeSimplifiedApi)(tempSdkOutputPath, report);
    (0, apiIndex_ts_1.generateIndexForApiFiles)(tempSdkOutputPath, report);
    const { domainsWithSchemas, hasMultilineProducts } = (0, schemasFunctionsIndex_ts_1.generateSchemaFunctions)(tempSdkOutputPath, supportedDomains, config, rawSchemas, editionsGenerated, jsonSchemaWithFieldsDynamicCalculation);
    (0, domainIndex_ts_1.generateIndexForDomains)(tempSdkOutputPath, report, domainsWithSchemas);
    return { report, hasMultilineProducts };
});
exports.generateDomains = generateDomains;
