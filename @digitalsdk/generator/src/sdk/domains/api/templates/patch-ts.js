"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.patchApiFunction = void 0;
const path_1 = require("path");
const handlebarsUtil_1 = require("../../../../utils/handlebarsUtil");
const patchApiFunction = ({ domainName, methodName, methodPath, methodUrl, methodParams, description, responseInfo, requestInfo, includedRequestInfo, resourceType, optsParams, optsParamsRequired, docType, includeWrapper, isList, sinceVersion, }) => {
    const patchTemplatePath = (0, path_1.join)(__dirname, 'patch-ts.handlebars');
    const patchTemplate = (0, handlebarsUtil_1.compileTemplateFile)(patchTemplatePath);
    const generatedFunction = patchTemplate({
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
exports.patchApiFunction = patchApiFunction;
