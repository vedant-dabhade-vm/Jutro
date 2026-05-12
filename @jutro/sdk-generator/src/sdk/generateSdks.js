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
exports.generateSdks = void 0;
const axios_1 = __importDefault(require("axios"));
const fs_extra_1 = require("fs-extra");
const handlebars_1 = __importDefault(require("handlebars"));
const path_1 = require("path");
const generator_1 = require("@digitalsdk/generator");
const internal_1 = require("@digitalsdk/internal");
const generateSdks = ({ dryRun, sdkConfigs, outputPath, jsonSchemaWithFieldsDynamicCalculation, }) => __awaiter(void 0, void 0, void 0, function* () {
    const initialOutputDir = outputPath || '.';
    const outputModuleDir = (0, path_1.join)(initialOutputDir, 'src', 'generated');
    yield (0, generator_1.generateSdks)({
        dryRun,
        sdkConfigs,
        outputPath: outputModuleDir,
        jsonSchemaWithFieldsDynamicCalculation,
    });
    const languageConfigs = yield getPreferredLanguagesPerConfig(sdkConfigs);
    sdkConfigs.forEach(config => {
        const languages = languageConfigs[config.targetUrl];
        const defaultLanguage = languages
            ? (0, internal_1.getDefaultLanguage)(languages)
            : undefined;
        const jutroConfig = generateJutroConfigForSdk(config, defaultLanguage);
        if (dryRun) {
            writeJutroConfig(config, jutroConfig, (0, path_1.join)(outputModuleDir, 'temp'));
        }
        else {
            writeJutroConfig(config, jutroConfig, outputModuleDir);
        }
    });
});
exports.generateSdks = generateSdks;
const generateJutroConfigForSdk = (config, defaultLanguage) => {
    const sdkConfigTemplatePath = (0, path_1.resolve)(require.resolve('@jutro/sdk-generator'), '../sdk/templates/jutro-config.ts.handlebars');
    const jutroConfigTemplate = compileTemplateFile(sdkConfigTemplatePath);
    return jutroConfigTemplate({
        target: config.target,
        defaultLanguage,
    });
};
const writeJutroConfig = (config, jutroConfig, outputPath) => {
    (0, fs_extra_1.appendFileSync)((0, path_1.join)(outputPath, config.name, 'index.ts'), `\nexport { initSdkJutro } from './jutroConfig';`);
    /* istanbul ignore next */
    (0, fs_extra_1.writeFileSync)((0, path_1.join)(outputPath, config.name, 'jutroConfig.ts'), jutroConfig);
};
const compileTemplateFile = (templateFilePath) => {
    const createTemplateFile = (0, fs_extra_1.readFileSync)(templateFilePath, {
        encoding: 'utf8',
    });
    return handlebars_1.default.compile(createTemplateFile, {
        noEscape: true,
    });
};
const getPreferredLanguagesPerConfig = (configs) => __awaiter(void 0, void 0, void 0, function* () {
    const promises = configs
        .filter(config => !config.disableSchemaGeneration)
        .map((config) => __awaiter(void 0, void 0, void 0, function* () {
        return ({
            [config.targetUrl]: yield getPreferredLanguages(config),
        });
    }));
    const languageResult = yield Promise.all(promises);
    return languageResult.reduce((acc, result) => (Object.assign(Object.assign({}, acc), result)), {});
});
const getPreferredLanguages = (config) => __awaiter(void 0, void 0, void 0, function* () {
    const { targetUrl, authCredentials } = config;
    const { username, password } = authCredentials;
    const response = yield axios_1.default.get(`${targetUrl}/rest/common/v1/typelists/LanguageType`, {
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
        },
        auth: {
            username,
            password,
        },
    });
    return response.data.data.attributes.typeKeys.map(language => ({
        code: language.code,
        priority: language.priority,
    }));
});
