"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createDocumentApiFunction = void 0;
const path_1 = require("path");
const handlebarsUtil_1 = require("../../../../utils/handlebarsUtil");
const createDocumentApiFunction = ({ domainName, methodName, methodPath, methodUrl, methodParams, description, responseInfo, requestInfo, includedRequestInfo, resourceType, optsParams, optsParamsRequired, docType, includeWrapper, isList, sinceVersion, }) => {
    const createTemplatePath = (0, path_1.join)(__dirname, 'createDocument-ts.handlebars');
    const createTemplate = (0, handlebarsUtil_1.compileTemplateFile)(createTemplatePath);
    const generatedFunction = createTemplate({
        domainName,
        methodName,
        methodPath,
        methodUrl,
        methodParams,
        description,
        responseInfo,
        requestInfo,
        includedRequestInfo,
        resourceType,
        optsParams,
        optsParamsRequired,
        docType,
        includeWrapper,
        isList,
        sinceVersion,
    });
    return generatedFunction;
};
exports.createDocumentApiFunction = createDocumentApiFunction;
