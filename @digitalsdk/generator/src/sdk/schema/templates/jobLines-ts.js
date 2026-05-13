"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateJobLinesType = void 0;
const fs_extra_1 = require("fs-extra");
const path_1 = require("path");
const handlebarsUtil_1 = require("../../../utils/handlebarsUtil");
const getImports = (risks) => {
    const imports = Object.values(risks).reduce((acc, risk) => [
        ...acc,
        risk.schemaName,
        ...(risk.risks ? getImports(risk.risks) : []),
    ], []);
    return imports;
};
const generateCoveragesString = (coverages) => {
    const coveragesString = Object.entries(coverages).reduce((acc, [coverageName, coverage]) => `${acc}
        '${coverageName}'?: Coverage${coverage['scheduled-items']
        ? ` & { 'scheduled-items'?: ScheduledItem[]; }`
        : ''};`, '');
    return `coverages?: {
        ${coveragesString}
    };`;
};
const generateRiskString = (risks, isArray) => {
    const riskStrings = Object.entries(risks).reduce((acc, [riskName, risk]) => `${acc}
    '${riskName}'?: {
        data: ${risk.schemaName};
        ${risk.coverages ? generateCoveragesString(risk.coverages) : ''}
        ${risk.risks ? generateRiskString(risk.risks, true) : ''}
    }${isArray ? '[]' : ''};`, '');
    return riskStrings;
};
const generateJobLinesType = (destinationDirPath, summary) => {
    const jobLinesTemplatePath = (0, path_1.resolve)(__dirname, 'jobLines-ts.handlebars');
    const jobLinesTemplate = (0, handlebarsUtil_1.compileTemplateFile)(jobLinesTemplatePath);
    const linesString = generateRiskString(summary.lines, false);
    const imports = ['Coverage', 'ScheduledItem', ...getImports(summary.lines)];
    const jobLinesType = jobLinesTemplate({
        imports,
        linesString,
    });
    (0, fs_extra_1.writeFileSync)((0, path_1.join)(destinationDirPath, 'JobLines.ts'), jobLinesType);
};
exports.generateJobLinesType = generateJobLinesType;
