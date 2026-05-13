"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postArrayApiFunction = void 0;
const path_1 = require("path");
const handlebarsUtil_1 = require("../../../../utils/handlebarsUtil");
const postArrayApiFunction = ({ domainName, methodName, methodPath, methodUrl, methodParams, description, responseInfo, requestInfo, includedRequestInfo, resourceType, optsParams, optsParamsRequired, docType, includeWrapper, isList, sinceVersion, }) => {
    const postArrayTemplatePath = (0, path_1.join)(__dirname, 'postArray-ts.handlebars');
    const postArrayTemplate = (0, handlebarsUtil_1.compileTemplateFile)(postArrayTemplatePath);
    const generatedFunction = postArrayTemplate({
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
exports.postArrayApiFunction = postArrayApiFunction;
