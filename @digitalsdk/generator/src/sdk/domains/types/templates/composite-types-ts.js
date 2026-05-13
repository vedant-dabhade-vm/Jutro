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
exports.generateCompositeSimplifiedRequestTypes = void 0;
const fs_extra_1 = require("fs-extra");
const path_1 = require("path");
const codeQualityUtil_1 = require("../../../../utils/codeQualityUtil");
const handlebarsUtil_1 = require("../../../../utils/handlebarsUtil");
const loggingUtil_1 = require("../../../../utils/loggingUtil");
const reportUtils_1 = require("../../utils/reportUtils");
const generateCompositeSimplifiedRequestTypes = (destinationDirPath, report) => __awaiter(void 0, void 0, void 0, function* () {
    const compositeTypesTemplatePath = (0, path_1.resolve)(__dirname, 'composite-types-ts.handlebars');
    const compositeTypesTemplate = (0, handlebarsUtil_1.compileTemplateFile)(compositeTypesTemplatePath);
    const generatedComposite = report.find(sourceInfo => sourceInfo.domainName === 'composite');
    if (generatedComposite) {
        const reportWithoutComposite = (0, reportUtils_1.filterCompositeAndBatchFromReport)(report);
        const reportWithoutUnsupportedComposite = filterUnsupportedCompositeRequestTypes(reportWithoutComposite);
        const destinationDir = (0, path_1.join)(destinationDirPath, 'composite', 'types');
        const uniqueImportsReport = reportWithoutUnsupportedComposite.map(sourceInfo => ({
            domainName: sourceInfo.domainName,
            importedTypes: sourceInfo.importedTypes.map(importedType => ({
                functionName: importedType.functionName,
                argumentType: importedType.argumentType,
                method: importedType.method,
            })),
        }));
        const generatedCompositeTypesIndex = compositeTypesTemplate({
            report: uniqueImportsReport,
        });
        const prettieredCompositeTypesFile = yield (0, codeQualityUtil_1.prettyContent)(generatedCompositeTypesIndex);
        (0, fs_extra_1.writeFileSync)(`${destinationDir}/CompositeRequestWithTypedSubRequests.ts`, prettieredCompositeTypesFile);
        (0, loggingUtil_1.logGreen)(`File types/CompositeRequestWithTypedSubRequests.ts successfully created`);
    }
});
exports.generateCompositeSimplifiedRequestTypes = generateCompositeSimplifiedRequestTypes;
/**
 * Filters unsupport composite request types from reports
 *
 * @param {report} report providing information for schema name and imported types
 * @returns {GenerationReport} returns a report with requests allowed fot composite API
 */
const filterUnsupportedCompositeRequestTypes = (report) => report.reduce((prevReport, currentReport) => [
    ...prevReport,
    Object.assign(Object.assign({}, currentReport), { importedTypes: currentReport.importedTypes.filter(obj => obj.allowForCompositeApi === true) }),
], []);
