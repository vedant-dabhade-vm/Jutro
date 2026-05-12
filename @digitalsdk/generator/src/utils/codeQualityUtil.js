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
exports.prettyContent = exports.runPrettierAndRemoveUnusedImportsSdkApi = void 0;
const fs_extra_1 = require("fs-extra");
const path_1 = require("path");
const prettier_1 = require("prettier");
const terser_1 = require("terser");
const loggingUtil_1 = require("../utils/loggingUtil");
const prettierOptions = {
    printWidth: 80,
    tabWidth: 4,
    trailingComma: 'es5',
    arrowParens: 'avoid',
    endOfLine: 'auto',
    bracketSameLine: false,
    bracketSpacing: true,
    singleQuote: true,
    useTabs: false,
    semi: true,
    parser: 'typescript',
    plugins: [require.resolve('prettier-plugin-organize-imports')],
};
const runPrettierAndRemoveUnusedImportsSdkApi = (outPutDirectory, supportedDomains, entitySchemaReports, config) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, e_1, _b, _c, _d, e_2, _e, _f;
    (0, loggingUtil_1.logGreen)(`Applying prettier. Please wait...`);
    const { disableSchemaGeneration, target } = config;
    // Api file Paths
    const apiPaths = supportedDomains.map(domainDirectory => {
        const apiFileName = (0, path_1.join)(outPutDirectory, domainDirectory, 'api', `${domainDirectory}Api.ts`);
        return apiFileName;
    });
    // Validation file Paths
    let validationFunctionPaths = [];
    // JobLines Path
    let additionalFilePaths = [];
    if (!disableSchemaGeneration) {
        if (target === 'PC') {
            additionalFilePaths = [(0, path_1.join)(outPutDirectory, 'JobLines.ts')];
        }
        validationFunctionPaths = generateValidationFunctionPaths(config, entitySchemaReports, outPutDirectory);
    }
    try {
        for (var _g = true, _h = __asyncValues([...validationFunctionPaths]), _j; _j = yield _h.next(), _a = _j.done, !_a;) {
            _c = _j.value;
            _g = false;
            try {
                const path = _c;
                try {
                    yield minifyFile(path);
                }
                catch (error) {
                    logPrettierError(error, path);
                }
            }
            finally {
                _g = true;
            }
        }
    }
    catch (e_1_1) { e_1 = { error: e_1_1 }; }
    finally {
        try {
            if (!_g && !_a && (_b = _h.return)) yield _b.call(_h);
        }
        finally { if (e_1) throw e_1.error; }
    }
    try {
        for (var _k = true, _l = __asyncValues([
            ...apiPaths,
            ...additionalFilePaths,
            ...validationFunctionPaths,
        ]), _m; _m = yield _l.next(), _d = _m.done, !_d;) {
            _f = _m.value;
            _k = false;
            try {
                const path = _f;
                try {
                    yield prettyFile(path);
                }
                catch (error) {
                    logPrettierError(error, path);
                }
            }
            finally {
                _k = true;
            }
        }
    }
    catch (e_2_1) { e_2 = { error: e_2_1 }; }
    finally {
        try {
            if (!_k && !_d && (_e = _l.return)) yield _e.call(_l);
        }
        finally { if (e_2) throw e_2.error; }
    }
});
exports.runPrettierAndRemoveUnusedImportsSdkApi = runPrettierAndRemoveUnusedImportsSdkApi;
const minifyFile = (filePath) => __awaiter(void 0, void 0, void 0, function* () {
    const contentToMinify = (0, fs_extra_1.readFileSync)(filePath, 'utf-8');
    if (contentToMinify !== undefined) {
        const minifiedContent = yield (0, terser_1.minify)(contentToMinify, {
            module: true,
            nameCache: {},
            mangle: false,
        });
        if (minifiedContent === null || minifiedContent === void 0 ? void 0 : minifiedContent.code) {
            (0, fs_extra_1.writeFileSync)(filePath, minifiedContent.code);
        }
        else {
            (0, loggingUtil_1.logYellow)(`Failed to minify code for ${filePath}\n`);
        }
    }
});
const generateValidationFunctionPaths = (config, entitySchemaReports, outPutDirectory) => {
    var _a, _b;
    const products = (_b = (_a = entitySchemaReports[config.name]) === null || _a === void 0 ? void 0 : _a.products) !== null && _b !== void 0 ? _b : undefined;
    let validationFunctionPaths = [
        (0, path_1.join)(outPutDirectory, 'schema', 'validation', 'validationFunctions.js'),
    ];
    if (products) {
        Object.keys(products).forEach(product => {
            const { editions } = products[product];
            if (editions) {
                const editionPaths = editions.map(edition => (0, path_1.join)(outPutDirectory, 'schema', 'products', product, edition.editionName, 'schema', 'validation', 'validationFunctions.js'));
                validationFunctionPaths = [
                    ...validationFunctionPaths,
                    ...editionPaths,
                ];
            }
        });
    }
    return validationFunctionPaths;
};
const prettyFile = (filePath) => __awaiter(void 0, void 0, void 0, function* () {
    const contentToPrettier = (0, fs_extra_1.readFileSync)(filePath, 'utf-8');
    const outputContent = yield (0, prettier_1.format)(contentToPrettier, prettierOptions);
    (0, fs_extra_1.writeFileSync)(filePath, outputContent);
});
const prettyContent = (contentToPrettier) => __awaiter(void 0, void 0, void 0, function* () { return (0, prettier_1.format)(contentToPrettier, prettierOptions); });
exports.prettyContent = prettyContent;
const logPrettierError = (error, fileName) => {
    (0, loggingUtil_1.logYellow)(`Code quality updates failed for ${fileName}. You may need to manually run prettier or lint fix\n`);
    if (error instanceof Error) {
        (0, loggingUtil_1.logYellow)(error.message);
    }
};
