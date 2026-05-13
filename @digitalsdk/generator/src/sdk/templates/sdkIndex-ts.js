"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateIndexForSdk = void 0;
const fs_extra_1 = require("fs-extra");
const path_1 = require("path");
const handlebarsUtil_1 = require("../../utils/handlebarsUtil");
const loggingUtil_1 = require("../../utils/loggingUtil");
const generateIndexForSdk = (destinationDirPath, sdkConfig, entitySchemaReports, hasMultilineProducts) => {
    var _a, _b;
    const { disableSchemaGeneration, name } = sdkConfig;
    const sdkIndexTemplatePath = (0, path_1.resolve)(__dirname, 'sdkIndex-ts.handlebars');
    const sdkIndexTemplate = (0, handlebarsUtil_1.compileTemplateFile)(sdkIndexTemplatePath);
    const generatedSdkPath = destinationDirPath;
    const sdkContainsProducts = Object.keys((_b = (_a = entitySchemaReports[name]) === null || _a === void 0 ? void 0 : _a.products) !== null && _b !== void 0 ? _b : {}).length > 0;
    const generatedSdkIndex = sdkIndexTemplate({
        disableSchemaGeneration,
        sdkContainsProducts,
        hasMultilineProducts,
    });
    (0, fs_extra_1.writeFileSync)(`${generatedSdkPath}/index.ts`, generatedSdkIndex);
    (0, loggingUtil_1.logGreen)(`SDK index.ts successfully created`);
};
exports.generateIndexForSdk = generateIndexForSdk;
