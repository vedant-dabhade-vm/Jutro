"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateLobManifestFile = void 0;
const fs_extra_1 = require("fs-extra");
const path_1 = require("path");
const handlebarsUtil_1 = require("../../../utils/handlebarsUtil");
const generateLobManifestFile = (destinationDirPath, jobLinesSummary) => {
    if (Object.keys(jobLinesSummary.lines).length > 0) {
        const lobManifestTemplatePath = (0, path_1.resolve)(__dirname, 'LOBmanifest-json.handlebars');
        const lobManifestTemplate = (0, handlebarsUtil_1.compileTemplateFile)(lobManifestTemplatePath);
        const prettyJobLinesSummary = JSON.stringify(jobLinesSummary, null, 2);
        const lobManifest = lobManifestTemplate({
            manifestString: prettyJobLinesSummary,
        });
        (0, fs_extra_1.writeFileSync)((0, path_1.join)(destinationDirPath, 'LOB.manifest.json'), lobManifest);
    }
};
exports.generateLobManifestFile = generateLobManifestFile;
