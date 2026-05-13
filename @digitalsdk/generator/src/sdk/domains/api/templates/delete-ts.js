"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteApiFunction = void 0;
const path_1 = require("path");
const handlebarsUtil_1 = require("../../../../utils/handlebarsUtil");
const deleteApiFunction = ({ domainName, methodName, methodPath, methodUrl, methodParams, description, responseInfo, requestInfo, includedRequestInfo, resourceType, optsParams, optsParamsRequired, docType, includeWrapper, isList, sinceVersion, }) => {
    const deleteTemplatePath = (0, path_1.join)(__dirname, 'delete-ts.handlebars');
    const deleteTemplate = (0, handlebarsUtil_1.compileTemplateFile)(deleteTemplatePath);
    const generatedFunction = deleteTemplate({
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
exports.deleteApiFunction = deleteApiFunction;
