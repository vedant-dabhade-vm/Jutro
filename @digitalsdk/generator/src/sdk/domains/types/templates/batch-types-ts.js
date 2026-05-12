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
exports.generateBatchRequestTypes = void 0;
const fs_extra_1 = require("fs-extra");
const lodash_1 = require("lodash");
const path_1 = require("path");
const codeQualityUtil_1 = require("../../../../utils/codeQualityUtil");
const handlebarsUtil_1 = require("../../../../utils/handlebarsUtil");
const loggingUtil_1 = require("../../../../utils/loggingUtil");
const reportUtils_1 = require("../../utils/reportUtils");
const generateBatchRequestTypes = (destinationDirPath, reportWithoutComposite) => { var _a, reportWithoutComposite_1, reportWithoutComposite_1_1; return __awaiter(void 0, void 0, void 0, function* () {
    var _b, e_1, _c, _d;
    const batchTypesTemplatePath = (0, path_1.resolve)(__dirname, 'batch-types-ts.handlebars');
    const batchTypesTemplate = (0, handlebarsUtil_1.compileTemplateFile)(batchTypesTemplatePath);
    try {
        for (_a = true, reportWithoutComposite_1 = __asyncValues(reportWithoutComposite); reportWithoutComposite_1_1 = yield reportWithoutComposite_1.next(), _b = reportWithoutComposite_1_1.done, !_b;) {
            _d = reportWithoutComposite_1_1.value;
            _a = false;
            try {
                const schemaReport = _d;
                if (schemaReport.generateBatchSimplified) {
                    const destinationDir = (0, path_1.join)(destinationDirPath, schemaReport.domainName, 'types');
                    const uniqueImports = (0, reportUtils_1.generateUniqueImportedTypeArrayForReport)([
                        schemaReport,
                    ]);
                    const generatedBatchSubTypesFile = batchTypesTemplate({
                        report: schemaReport,
                        uniqueImports,
                    });
                    const prettieredBatchSubTypesFile = yield (0, codeQualityUtil_1.prettyContent)(generatedBatchSubTypesFile);
                    (0, fs_extra_1.writeFileSync)(`${destinationDir}/BatchRequestWith${(0, lodash_1.upperFirst)(schemaReport.domainName)}TypedSubRequests.ts`, prettieredBatchSubTypesFile);
                    (0, loggingUtil_1.logGreen)(`File types/BatchRequestWith${(0, lodash_1.upperFirst)(schemaReport.domainName)}TypedSubRequests.ts successfully created`);
                }
            }
            finally {
                _a = true;
            }
        }
    }
    catch (e_1_1) { e_1 = { error: e_1_1 }; }
    finally {
        try {
            if (!_a && !_b && (_c = reportWithoutComposite_1.return)) yield _c.call(reportWithoutComposite_1);
        }
        finally { if (e_1) throw e_1.error; }
    }
}); };
exports.generateBatchRequestTypes = generateBatchRequestTypes;
