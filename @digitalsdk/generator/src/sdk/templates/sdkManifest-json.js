"use strict";
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateSdkManifest = void 0;
const fs_extra_1 = require("fs-extra");
const path_1 = require("path");
const package_json_1 = require("../../../package.json");
const handlebarsUtil_1 = require("../../utils/handlebarsUtil");
const generateSdkManifest = (destinationDirPath, config) => {
    const { authCredentials } = config, sanitisedConfig = __rest(config, ["authCredentials"]);
    const sdkManifestTemplatePath = (0, path_1.resolve)(__dirname, 'sdkManifest-json.handlebars');
    const sdkManifestTemplate = (0, handlebarsUtil_1.compileTemplateFile)(sdkManifestTemplatePath);
    const sdkManifestSummary = JSON.stringify({
        timestamp: new Date().toISOString(),
        config: sanitisedConfig,
        sdkVersion: package_json_1.version,
    }, null, 2);
    const sdkManifests = sdkManifestTemplate({
        manifestString: sdkManifestSummary,
    });
    (0, fs_extra_1.writeFileSync)((0, path_1.join)(destinationDirPath, 'SDK.manifest.json'), sdkManifests);
};
exports.generateSdkManifest = generateSdkManifest;
