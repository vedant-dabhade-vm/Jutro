"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getApiFunction = void 0;
const path_1 = require("path");
const handlebarsUtil_1 = require("../../../../utils/handlebarsUtil");
const getApiFunction = ({ domainName, methodName, methodPath, methodUrl, methodParams, description, responseInfo, requestInfo, includedRequestInfo, resourceType, optsParams, optsParamsRequired, docType, includeWrapper, isList, sinceVersion, }) => {
    const getTemplatePath = (0, path_1.join)(__dirname, 'get-ts.handlebars');
    const getTemplate = (0, handlebarsUtil_1.compileTemplateFile)(getTemplatePath);
    const generatedFunction = getTemplate({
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
exports.getApiFunction = getApiFunction;
