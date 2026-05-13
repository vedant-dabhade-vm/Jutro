"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeSubSchemaIndexFile = void 0;
const fs_extra_1 = require("fs-extra");
const path_1 = require("path");
const handlebarsUtil_1 = require("../../../utils/handlebarsUtil");
const schemaUtils_1 = require("../../domains/utils/schemaUtils");
const writeSubSchemaIndexFile = (destinationDirPath, definitions) => {
    const subSchemaTemplateIndexPath = (0, path_1.resolve)(__dirname, 'subSchemaIndex-ts.handlebars');
    const subSchemaTemplateIndex = (0, handlebarsUtil_1.compileTemplateFile)(subSchemaTemplateIndexPath);
    const schemaKeys = Object.keys(definitions).map(key => (0, schemaUtils_1.sanitizeSchemaName)(key));
    const index = subSchemaTemplateIndex({ schemaKeys });
    const subSchemaIndexPath = (0, path_1.join)(destinationDirPath, `index.ts`);
    (0, fs_extra_1.writeFileSync)(subSchemaIndexPath, index);
};
exports.writeSubSchemaIndexFile = writeSubSchemaIndexFile;
