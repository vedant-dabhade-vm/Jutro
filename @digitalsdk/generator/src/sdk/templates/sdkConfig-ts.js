"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateSdkConfigFile = void 0;
const fs_extra_1 = require("fs-extra");
const path_1 = require("path");
const internal_1 = require("@digitalsdk/internal");
const handlebarsUtil_1 = require("../../utils/handlebarsUtil");
const loggingUtil_1 = require("../../utils/loggingUtil");
const generateSdkConfigFile = (destinationDirPath, config, entitySchemaReports, languages, hasMultilineProducts) => {
    var _a, _b;
    const generatedSdkPath = destinationDirPath;
    const sdkConfigTemplatePath = (0, path_1.resolve)(__dirname, 'sdkConfig-ts.handlebars');
    const sdkConfigTemplate = (0, handlebarsUtil_1.compileTemplateFile)(sdkConfigTemplatePath);
    const sdkContainsProducts = Object.keys((_b = (_a = entitySchemaReports[config.name]) === null || _a === void 0 ? void 0 : _a.products) !== null && _b !== void 0 ? _b : {}).length >
        0;
    const defaultLanguage = languages
        ? (0, internal_1.getDefaultLanguage)(languages)
        : undefined;
    const generatedSdkConfig = sdkConfigTemplate({
        target: config.target,
        sdkContainsProducts,
        defaultLanguage,
        hasMultilineProducts,
    });
    (0, fs_extra_1.writeFileSync)(`${generatedSdkPath}/sdkConfig.ts`, generatedSdkConfig);
    (0, loggingUtil_1.logGreen)(`SDK sdkConfig.ts successfully created`);
};
exports.generateSdkConfigFile = generateSdkConfigFile;
