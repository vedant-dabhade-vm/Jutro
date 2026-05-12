"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.patchDocumentApiFunction = void 0;
const path_1 = require("path");
const handlebarsUtil_1 = require("../../../../utils/handlebarsUtil");
const patchDocumentApiFunction = ({ domainName, methodName, methodPath, methodUrl, methodParams, description, responseInfo, requestInfo, includedRequestInfo, resourceType, optsParams, optsParamsRequired, docType, includeWrapper, isList, sinceVersion, }) => {
    const patchDocumentTemplatePath = (0, path_1.join)(__dirname, 'patchDocument-ts.handlebars');
    const patchDocumentTemplate = (0, handlebarsUtil_1.compileTemplateFile)(patchDocumentTemplatePath);
    const generatedFunction = patchDocumentTemplate({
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
exports.patchDocumentApiFunction = patchDocumentApiFunction;
