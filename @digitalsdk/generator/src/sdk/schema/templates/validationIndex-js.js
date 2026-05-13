"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeValidationIndexToFile = void 0;
const fs_extra_1 = require("fs-extra");
const path_1 = require("path");
const handlebarsUtil_1 = require("../../../utils/handlebarsUtil");
const loggingUtil_1 = require("../../../utils/loggingUtil");
const writeValidationIndexToFile = (destinationDirPath, schemasWithIds) => {
    const validationIndexTemplatePath = (0, path_1.resolve)(__dirname, 'validationIndex-js.handlebars');
    const validationIndexTemplate = (0, handlebarsUtil_1.compileTemplateFile)(validationIndexTemplatePath);
    const validationIndex = validationIndexTemplate({
        schemaNames: Object.keys(schemasWithIds),
    });
    (0, fs_extra_1.writeFileSync)((0, path_1.join)(destinationDirPath, 'index.js'), validationIndex);
    (0, loggingUtil_1.logGreen)(`Validation functions index successfully created`);
};
exports.writeValidationIndexToFile = writeValidationIndexToFile;
