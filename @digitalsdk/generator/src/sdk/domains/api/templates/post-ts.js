"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postApiFunction = void 0;
const path_1 = require("path");
const handlebarsUtil_1 = require("../../../../utils/handlebarsUtil");
const postApiFunction = ({ domainName, methodName, methodPath, methodUrl, methodParams, description, responseInfo, requestInfo, includedRequestInfo, resourceType, optsParams, optsParamsRequired, docType, includeWrapper, isList, sinceVersion, }) => {
    const postTemplatePath = (0, path_1.join)(__dirname, 'post-ts.handlebars');
    const postTemplate = (0, handlebarsUtil_1.compileTemplateFile)(postTemplatePath);
    const postTemplateType = getPostTemplateType(requestInfo, includedRequestInfo);
    const generatedFunction = postTemplate({
        postTemplateType,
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
exports.postApiFunction = postApiFunction;
const getPostTemplateType = (requestInfo, includedRequestInfo) => {
    if (!requestInfo && !includedRequestInfo) {
        return 'postEmptyRequest';
    }
    if (requestInfo && !includedRequestInfo) {
        return 'postRequestInfoOnly';
    }
    if (!requestInfo && includedRequestInfo) {
        return 'postInclusionsOnly';
    }
    return 'postRequestInfoAndInclusions';
};
