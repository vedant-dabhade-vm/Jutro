"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateCompositeSimplifiedApi = void 0;
const fs_extra_1 = require("fs-extra");
const path_1 = require("path");
const handlebarsUtil_1 = require("../../../../utils/handlebarsUtil");
const loggingUtil_1 = require("../../../../utils/loggingUtil");
const generateCompositeSimplifiedApi = (destinationDirPath, report) => {
    const generatedComposite = report.find(sourceInfo => sourceInfo.domainName === 'composite');
    if (generatedComposite) {
        const apiDestinationOutputPath = (0, path_1.join)(destinationDirPath, 'composite', 'api');
        const compositeApiSimplifiedTemplatePath = (0, path_1.join)(__dirname, 'compositeApiSimplified-ts.handlebars');
        const compositeApiSimplifiedTemplate = (0, handlebarsUtil_1.compileTemplateFile)(compositeApiSimplifiedTemplatePath);
        const generatedCompositeApiSimplified = compositeApiSimplifiedTemplate({});
        const compositeApiSimplifiedName = 'compositeApiSimplified';
        (0, fs_extra_1.writeFileSync)(`${apiDestinationOutputPath}/${compositeApiSimplifiedName}.ts`, generatedCompositeApiSimplified);
        (0, loggingUtil_1.logGreen)(`File types/${compositeApiSimplifiedName}.ts successfully created`);
    }
};
exports.generateCompositeSimplifiedApi = generateCompositeSimplifiedApi;
