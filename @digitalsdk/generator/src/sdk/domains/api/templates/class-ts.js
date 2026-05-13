"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateApiClassFile = void 0;
const fs_extra_1 = require("fs-extra");
const path_1 = require("path");
const handlebarsUtil_1 = require("../../../../utils/handlebarsUtil");
const generateApiClassFile = ({ destinationDirPath, apiFileName, typesToImport, methods, domainName, urlPath, actionMap, generateBatchSimplified, }) => __awaiter(void 0, void 0, void 0, function* () {
    const classTemplatePath = (0, path_1.join)(__dirname, 'class-ts.handlebars');
    const classTemplate = (0, handlebarsUtil_1.compileTemplateFile)(classTemplatePath);
    const generatedApiClass = classTemplate({
        typesToImport,
        methods,
        domainName,
        urlPath,
        actionMap: JSON.stringify(actionMap, null, 2),
        generateBatchSimplified,
    });
    (0, fs_extra_1.writeFileSync)(`${destinationDirPath}/${apiFileName}.ts`, generatedApiClass);
});
exports.generateApiClassFile = generateApiClassFile;
