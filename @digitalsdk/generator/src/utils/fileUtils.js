"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sdkTemplatesPath = exports.schemaFunctionsTemplatesPath = exports.typesTemplatesPath = exports.apiTemplatesPath = exports.domainTemplatesPath = exports.schemaTemplatesPath = exports.deleteFolder = exports.createDirectory = void 0;
const fs_extra_1 = require("fs-extra");
const path_1 = require("path");
const loggingUtil_1 = require("../utils/loggingUtil");
const schemaTemplatesPath = (0, path_1.resolve)(require.resolve('@digitalsdk/generator'), '../../src/sdk/schema/templates/');
exports.schemaTemplatesPath = schemaTemplatesPath;
const domainTemplatesPath = (0, path_1.resolve)(require.resolve('@digitalsdk/generator'), '../../src/sdk/domains/templates/');
exports.domainTemplatesPath = domainTemplatesPath;
const apiTemplatesPath = (0, path_1.resolve)(require.resolve('@digitalsdk/generator'), '../../src/sdk/domains/api/templates/');
exports.apiTemplatesPath = apiTemplatesPath;
const typesTemplatesPath = (0, path_1.resolve)(require.resolve('@digitalsdk/generator'), '../../src/sdk/domains/types/templates/');
exports.typesTemplatesPath = typesTemplatesPath;
const schemaFunctionsTemplatesPath = (0, path_1.resolve)(require.resolve('@digitalsdk/generator'), '../../src/sdk/domains/schema-functions/templates/');
exports.schemaFunctionsTemplatesPath = schemaFunctionsTemplatesPath;
const sdkTemplatesPath = (0, path_1.resolve)(require.resolve('@digitalsdk/generator'), '../../src/sdk/templates/');
exports.sdkTemplatesPath = sdkTemplatesPath;
const createDirectory = (path) => {
    if (!(0, fs_extra_1.existsSync)(path)) {
        (0, fs_extra_1.mkdirSync)(path, { recursive: true });
    }
};
exports.createDirectory = createDirectory;
const deleteFolder = (path) => {
    if ((0, fs_extra_1.existsSync)(path)) {
        try {
            (0, loggingUtil_1.log)(`Deleting Folder: ${path}`);
            (0, fs_extra_1.rmSync)(path, { recursive: true });
        }
        catch (error) {
            (0, loggingUtil_1.logError)(`Failed to delete the folder at ${path}`);
            throw error;
        }
    }
};
exports.deleteFolder = deleteFolder;
