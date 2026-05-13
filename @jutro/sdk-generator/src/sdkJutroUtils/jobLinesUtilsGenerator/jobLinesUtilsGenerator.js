"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateUtilsForJobLines = void 0;
const path_1 = __importDefault(require("path"));
const getNormalizedRelativePath_1 = require("../common/getNormalizedRelativePath");
const handlebarsUtils_1 = require("../common/handlebarsUtils");
const generateUtilsForJobLines = ({ jobLinesUtilsOutputPath, digitalSdkPath, }) => {
    const sdkRelativePath = (0, getNormalizedRelativePath_1.getNormalizedRelativePath)(jobLinesUtilsOutputPath, digitalSdkPath);
    (0, handlebarsUtils_1.writeFileFromHandlebarsTemplate)({
        templatePath: path_1.default.resolve(__dirname, 'indexTemplate.ts.handlebars'),
        outputPath: `${jobLinesUtilsOutputPath}/index.tsx`,
        templateInputObject: {
            jobLinesTypePath: sdkRelativePath,
        },
    });
};
exports.generateUtilsForJobLines = generateUtilsForJobLines;
