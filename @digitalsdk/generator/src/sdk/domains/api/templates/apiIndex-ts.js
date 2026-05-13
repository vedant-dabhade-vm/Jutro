"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateIndexForApiFiles = void 0;
const fs_extra_1 = require("fs-extra");
const path_1 = require("path");
const handlebarsUtil_1 = require("../../../../utils/handlebarsUtil");
const loggingUtil_1 = require("../../../../utils/loggingUtil");
const generateIndexForApiFiles = (destinationDirPath, report) => {
    const apiIndexTemplatePath = (0, path_1.resolve)(__dirname, 'apiIndex-ts.handlebars');
    const apiIndexTemplate = (0, handlebarsUtil_1.compileTemplateFile)(apiIndexTemplatePath);
    report.forEach(sourceInfo => {
        const destinationDir = (0, path_1.join)(destinationDirPath, sourceInfo.domainName, 'api');
        const generatedApiIndex = apiIndexTemplate({
            filename: `${sourceInfo.domainName}Api`,
        });
        (0, fs_extra_1.writeFileSync)(`${destinationDir}/index.ts`, generatedApiIndex);
        (0, loggingUtil_1.logGreen)(`File ${sourceInfo.domainName}/api/index.ts successfully created`);
    });
};
exports.generateIndexForApiFiles = generateIndexForApiFiles;
