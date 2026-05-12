"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateUtilsRootIndex = void 0;
const path_1 = __importDefault(require("path"));
const handlebarsUtils_1 = require("../common/handlebarsUtils");
const generateUtilsRootIndex = ({ outputPath, }) => {
    (0, handlebarsUtils_1.writeFileFromHandlebarsTemplate)({
        templatePath: path_1.default.resolve(__dirname, 'indexTemplate.ts.handlebars'),
        outputPath: `${outputPath}/index.tsx`,
        templateInputObject: {},
    });
};
exports.generateUtilsRootIndex = generateUtilsRootIndex;
