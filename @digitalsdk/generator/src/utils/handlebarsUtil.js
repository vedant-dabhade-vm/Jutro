"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.setupHandleBars = exports.compileTemplateFile = void 0;
const fs_extra_1 = require("fs-extra");
const handlebars_1 = __importDefault(require("handlebars"));
const lodash_1 = require("lodash");
const path_1 = require("path");
const fileUtils_1 = require("./fileUtils");
const jsDocsPartialTemplatePath = (0, path_1.join)(fileUtils_1.apiTemplatesPath, 'partials', 'jsDocs-partial.ts.handlebars');
const jsDocsArrayPartialTemplatePath = (0, path_1.join)(fileUtils_1.apiTemplatesPath, 'partials', 'jsDocsArray-partial.ts.handlebars');
const methodArrayPartialTemplatePath = (0, path_1.join)(fileUtils_1.apiTemplatesPath, 'partials', 'methodArray-partial.ts.handlebars');
const methodPartialTemplatePath = (0, path_1.join)(fileUtils_1.apiTemplatesPath, 'partials', 'method-partial.ts.handlebars');
const commonApiClassExportPartialTemplatePath = (0, path_1.join)(fileUtils_1.apiTemplatesPath, 'partials', 'commonApiClassExport-partial.ts.handlebars');
const commonApiClassImportsPartialTemplatePath = (0, path_1.join)(fileUtils_1.apiTemplatesPath, 'partials', 'commonApiClassImports-partial.ts.handlebars');
const editionSwitchPartialPath = (0, path_1.join)(fileUtils_1.schemaFunctionsTemplatesPath, 'partials', 'editionSwitch-partial.ts.handlebars');
const editionSwitchMultiProductPartialPath = (0, path_1.join)(fileUtils_1.schemaFunctionsTemplatesPath, 'partials', 'editionSwitchMultiProduct-partial.ts.handlebars');
const coverageGroupPartialPath = (0, path_1.join)(fileUtils_1.schemaFunctionsTemplatesPath, 'partials', 'coverageGroup-partial.ts.handlebars');
const compileTemplateFile = (templateFilePath) => {
    const createTemplateFile = (0, fs_extra_1.readFileSync)(templateFilePath, {
        encoding: 'utf8',
    });
    return handlebars_1.default.compile(createTemplateFile, {
        noEscape: true,
    });
};
exports.compileTemplateFile = compileTemplateFile;
const registerHandleBarsCurlyBracket = () => {
    handlebars_1.default.registerHelper('curly_bracket', (object, open) => (open ? '{' : '}'));
};
const registerHandleBarsIfConditional = () => {
    handlebars_1.default.registerHelper({
        eq: (v1, v2) => v1 === v2,
        gt: (v1, v2) => v1 > v2,
        or(...args) {
            return Array.prototype.slice.call(args, 0, -1).some(Boolean);
        },
        includes(value, array) {
            const list = array instanceof Array ||
                typeof array === 'string' ||
                array instanceof String
                ? array
                : [array];
            return list.includes(value);
        },
    });
};
const registerHandleBarsFormatDescription = () => {
    handlebars_1.default.registerHelper('format_description', (description, spaces) => {
        if (description) {
            const lines = description.split('\n');
            return lines
                .map(line => {
                const dashCount = (line.split(' ')[0].match(/-/g) || [])
                    .length;
                let formatterLine = `${' '.repeat(spaces)}`;
                switch (dashCount) {
                    case 0:
                    case 1: {
                        formatterLine = `${formatterLine}* ${line}`;
                        break;
                    }
                    default: {
                        formatterLine = `${formatterLine}*${'   '.repeat(dashCount)}* ${line}`;
                    }
                }
                return formatterLine;
            })
                .join('\n');
        }
        return undefined;
    });
};
const registerHandleBarsUpperFirst = () => {
    /* istanbul ignore next */
    handlebars_1.default.registerHelper('upper_first', str => (0, lodash_1.upperFirst)(str));
};
const registerHandleBarsJsDocsPartial = () => {
    handlebars_1.default.registerPartial('jsDocsPartial', compileTemplateFile(jsDocsPartialTemplatePath));
};
const registerEditionSwitchPartialPath = () => {
    handlebars_1.default.registerPartial('editionSwitch', compileTemplateFile(editionSwitchPartialPath));
};
const registerEditionMultiProductSwitchPartialPath = () => {
    handlebars_1.default.registerPartial('editionMultiProductSwitch', compileTemplateFile(editionSwitchMultiProductPartialPath));
};
const registerCoverageGroupPartialPath = () => {
    handlebars_1.default.registerPartial('coverageGroup', compileTemplateFile(coverageGroupPartialPath));
};
const registerJsonHelper = () => {
    handlebars_1.default.registerHelper('json', str => JSON.stringify(str, null, 2));
};
const registerHandleBarsJsDocsArrayPartial = () => {
    handlebars_1.default.registerPartial('jsDocsArrayPartial', compileTemplateFile(jsDocsArrayPartialTemplatePath));
};
const registerHandleBarsMethodPartial = () => {
    handlebars_1.default.registerPartial('methodPartial', compileTemplateFile(methodPartialTemplatePath));
};
const registerHandleBarsMethodArrayPartial = () => {
    handlebars_1.default.registerPartial('methodArrayPartial', compileTemplateFile(methodArrayPartialTemplatePath));
};
const registerHandleBarsCommonApiClassExportPartial = () => {
    handlebars_1.default.registerPartial('commonApiClassExport', compileTemplateFile(commonApiClassExportPartialTemplatePath));
};
const registerHandleBarsCommonApiClassImportsPartial = () => {
    handlebars_1.default.registerPartial('commonApiClassImports', compileTemplateFile(commonApiClassImportsPartialTemplatePath));
};
const registerHandleBarsPartials = () => {
    registerHandleBarsJsDocsPartial();
    registerHandleBarsJsDocsArrayPartial();
    registerHandleBarsMethodPartial();
    registerHandleBarsMethodArrayPartial();
    registerHandleBarsCommonApiClassExportPartial();
    registerHandleBarsCommonApiClassImportsPartial();
    registerEditionSwitchPartialPath();
    registerEditionMultiProductSwitchPartialPath();
    registerCoverageGroupPartialPath();
};
const registerHandleBarsHelpers = () => {
    registerHandleBarsCurlyBracket();
    registerHandleBarsIfConditional();
    registerHandleBarsFormatDescription();
    registerHandleBarsUpperFirst();
    registerJsonHelper();
};
const setupHandleBars = () => {
    registerHandleBarsPartials();
    registerHandleBarsHelpers();
};
exports.setupHandleBars = setupHandleBars;
