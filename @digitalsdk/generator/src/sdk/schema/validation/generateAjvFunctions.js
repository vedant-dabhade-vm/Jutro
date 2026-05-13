"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateAjvFunctions = void 0;
const ajv_1 = __importStar(require("ajv"));
const ajv_formats_1 = __importDefault(require("ajv-formats"));
const fs_extra_1 = require("fs-extra");
const path_1 = require("path");
const loggingUtil_1 = require("../../../utils/loggingUtil");
const schemaUtils_1 = require("../../domains/utils/schemaUtils");
const validationIndex_js_1 = require("../templates/validationIndex-js");
const ajvFormats_1 = __importDefault(require("./ajvFormats"));
const ajvKeywords_1 = require("./ajvKeywords");
const generateAjvFunctions = (currentSchemas, allBaseSchemas, outputFolder, editionName) => {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const standaloneCode = require('ajv/dist/standalone').default;
    (0, loggingUtil_1.logGreen)(`Generating validation functions ${editionName ? `for ${editionName}` : ''}`);
    const schemasWithIds = addIdsToSchemas(currentSchemas, allBaseSchemas);
    // AJV options (https://ajv.js.org/options.html)
    const ajvOptions = {
        formats: ajvFormats_1.default,
        allErrors: true,
        schemas: Object.values(schemasWithIds),
        code: {
            source: true,
            esm: true,
            lines: true,
            formats: (0, ajv_1._) `require('@digitalsdk/internal').formats`,
        },
        strict: false,
        jtd: true,
    };
    const ajv = new ajv_1.default(ajvOptions);
    (0, ajv_formats_1.default)(ajv);
    // https://ajv.js.org/keywords.html#define-keyword-with-compile-function
    ajv.addKeyword(ajvKeywords_1.xgwMaximumValidation);
    ajv.addKeyword(ajvKeywords_1.xgwMinimumValidation);
    ajv.addKeyword(ajvKeywords_1.xgwForbiddenValidation);
    ajv.addKeyword((0, ajvKeywords_1.xgwRequireValidationTemplate)('x-gw-requiredForBind'));
    ajv.addKeyword((0, ajvKeywords_1.xgwRequireValidationTemplate)('x-gw-requiredForIssue'));
    ajv.addKeyword((0, ajvKeywords_1.xgwRequireValidationTemplate)('x-gw-requiredForCreate'));
    ajv.addKeyword((0, ajvKeywords_1.xgwRequireValidationTemplate)('x-gw-requiredForValidation'));
    ajv.addKeyword((0, ajvKeywords_1.xgwRequireValidationTemplate)('x-gw-requiredForQuote'));
    // Generate using AJV's function
    const generatedValidationFunctions = standaloneCode(ajv);
    const removedAjvDepGeneratedFunctions = `/* eslint-disable */\n ${removeAjvDependency(generatedValidationFunctions)}`;
    writeValidationFunctionsToFile(outputFolder, removedAjvDepGeneratedFunctions);
    (0, validationIndex_js_1.writeValidationIndexToFile)(outputFolder, schemasWithIds);
};
exports.generateAjvFunctions = generateAjvFunctions;
const addIdsToSchemas = (currentSchemas, allBaseSchemas) => {
    const newDefinitions = Object.entries(currentSchemas).reduce((acc, [definitionName, definition]) => {
        const refs = (0, schemaUtils_1.getAllSchemaRefsForAjvGeneration)(definition, Object.assign(Object.assign({}, allBaseSchemas), currentSchemas));
        const newDefinition = Object.assign(Object.assign({}, definition), { $id: (0, schemaUtils_1.sanitizeSchemaName)(definitionName), definitions: Object.assign({}, refs) });
        return Object.assign(Object.assign({}, acc), { [(0, schemaUtils_1.sanitizeSchemaName)(definitionName)]: newDefinition });
    }, {});
    return newDefinitions;
};
const writeValidationFunctionsToFile = (outputFolder, prettiedValidationFunctions) => {
    (0, fs_extra_1.writeFileSync)((0, path_1.join)(outputFolder, 'validationFunctions.js'), prettiedValidationFunctions);
    (0, loggingUtil_1.logGreen)(`Validation functions successfully created`);
};
const removeAjvDependency = (generatedValidationCode) => {
    const replacedCode = generatedValidationCode.replaceAll('require("ajv/dist/runtime/ucs2length").default;', 'ajvHelperFunctionWrapper.ucs2length;');
    return `import { ajvHelperFunctionWrapper } from '@digitalsdk/internal';\n ${replacedCode}`;
};
