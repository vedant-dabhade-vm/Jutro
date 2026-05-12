"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateSchemaManifestFile = void 0;
const fs_extra_1 = require("fs-extra");
const path_1 = require("path");
const handlebarsUtil_1 = require("../../utils/handlebarsUtil");
const loggingUtil_1 = require("../../utils/loggingUtil");
const generateSchemaManifestFile = (destinationDirPath, domainEntities) => {
    if (domainEntities) {
        // This string.endsWith check should probably be moved to a function, it's duplicated in a few places
        const schemaManifestTemplatePath = (0, path_1.resolve)(__dirname, 'schemaManifest-json.handlebars');
        const schemaManifestTemplate = (0, handlebarsUtil_1.compileTemplateFile)(schemaManifestTemplatePath);
        const generatedSchemaManifest = schemaManifestTemplate({
            domainEntities,
        });
        (0, fs_extra_1.writeFileSync)((0, path_1.join)(destinationDirPath, 'schema.manifest.json'), generatedSchemaManifest);
        (0, loggingUtil_1.logSuccess)(`File ${destinationDirPath}/schema.manifest.json successfully created`);
    }
};
exports.generateSchemaManifestFile = generateSchemaManifestFile;
