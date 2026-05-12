"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeFileFromHandlebarsTemplate = void 0;
const fs_extra_1 = require("fs-extra");
const handlebars_1 = __importDefault(require("handlebars"));
function writeFileFromHandlebarsTemplate({ templatePath, outputPath, templateInputObject, }) {
    const template = (0, fs_extra_1.readFileSync)(templatePath, 'utf8');
    const compiledTemplate = handlebars_1.default.compile(template);
    const result = compiledTemplate(templateInputObject);
    (0, fs_extra_1.writeFileSync)(outputPath, result);
}
exports.writeFileFromHandlebarsTemplate = writeFileFromHandlebarsTemplate;
