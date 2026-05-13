"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateTypesIndexFiles = void 0;
const fs_extra_1 = require("fs-extra");
const lodash_1 = require("lodash");
const path_1 = require("path");
const handlebarsUtil_1 = require("../../../../utils/handlebarsUtil");
const loggingUtil_1 = require("../../../../utils/loggingUtil");
const reportUtils_1 = require("../../utils/reportUtils");
const generateTypesIndexFiles = (report, destinationDirPath) => {
    report.forEach((sourceInfo) => {
        const { domainName, importedTypes } = sourceInfo;
        const typesIndexTemplatePath = (0, path_1.resolve)(__dirname, 'types-index-ts.handlebars');
        const typesIndexTemplate = (0, handlebarsUtil_1.compileTemplateFile)(typesIndexTemplatePath);
        const domainTypeDirectory = (0, path_1.join)(destinationDirPath, domainName, 'types');
        const generatedTypeFiles = (0, fs_extra_1.readdirSync)(domainTypeDirectory);
        const optionTypes = (0, reportUtils_1.generateUniqueImportedTypeArray)(importedTypes, [
            'optionType',
        ]);
        const typesIndex = typesIndexTemplate({
            optionTypes: optionTypes.map(fileName => fileName.replace('.ts', '')),
            generatedTypeFiles: generatedTypeFiles
                .filter(fileName => fileName !== `${(0, lodash_1.upperFirst)(domainName)}QueryTypes.ts`)
                .map(fileName => fileName.replace('.ts', '')),
            domainName: (0, lodash_1.upperFirst)(domainName),
        });
        (0, fs_extra_1.writeFileSync)(`${domainTypeDirectory}/index.ts`, typesIndex);
        (0, loggingUtil_1.logGreen)(`File ${domainName}types/index.ts successfully created`);
    });
};
exports.generateTypesIndexFiles = generateTypesIndexFiles;
