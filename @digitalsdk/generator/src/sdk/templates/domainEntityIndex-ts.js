"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateEntityIndexFiles = void 0;
const fs_extra_1 = require("fs-extra");
const path_1 = require("path");
const fileUtils_1 = require("../../utils/fileUtils");
const handlebarsUtil_1 = require("../../utils/handlebarsUtil");
const generateEntityIndexFiles = (destinationDirPath, domainEntities) => {
    if (domainEntities) {
        const indexTemplatePath = (0, path_1.resolve)(__dirname, 'domainEntityIndex-ts.handlebars');
        const indexTemplate = (0, handlebarsUtil_1.compileTemplateFile)(indexTemplatePath);
        domainEntities.forEach(domainEntity => {
            const { domain } = domainEntity;
            domainEntity.entities.forEach(subDomainEntity => {
                const indexTemplateToWrite = indexTemplate(Object.assign(Object.assign({}, subDomainEntity), { domain }));
                const targetDir = `${destinationDirPath}/${domain}/${subDomainEntity.schemaName}`;
                (0, fileUtils_1.createDirectory)(targetDir);
                (0, fs_extra_1.writeFileSync)((0, path_1.join)(targetDir, 'index.ts'), indexTemplateToWrite);
            });
        });
    }
};
exports.generateEntityIndexFiles = generateEntityIndexFiles;
