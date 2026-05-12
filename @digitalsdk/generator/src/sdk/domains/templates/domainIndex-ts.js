"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateIndexForDomains = void 0;
const fs_extra_1 = require("fs-extra");
const path_1 = require("path");
const handlebarsUtil_1 = require("../../../utils/handlebarsUtil");
const loggingUtil_1 = require("../../../utils/loggingUtil");
const generateIndexForDomains = (destinationDirPath, report, domainsWithSchemas) => {
    const domainIndexTemplatePath = (0, path_1.resolve)(__dirname, 'domainIndex-ts.handlebars');
    const domainIndexTemplate = (0, handlebarsUtil_1.compileTemplateFile)(domainIndexTemplatePath);
    report.forEach(sourceInfo => {
        const destinationDir = (0, path_1.join)(destinationDirPath, sourceInfo.domainName);
        const generatedDomainIndex = domainIndexTemplate({
            schemaGenerated: domainsWithSchemas.find(domain => domain === sourceInfo.domainName),
        });
        (0, fs_extra_1.writeFileSync)(`${destinationDir}/index.ts`, generatedDomainIndex);
        (0, loggingUtil_1.logGreen)(`File ${sourceInfo.domainName}/index.ts successfully created`);
    });
};
exports.generateIndexForDomains = generateIndexForDomains;
