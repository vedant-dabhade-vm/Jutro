"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postListApiFunction = void 0;
const path_1 = require("path");
const handlebarsUtil_1 = require("../../../../utils/handlebarsUtil");
const postListApiFunction = ({ domainName, methodName, methodPath, methodUrl, methodParams, description, responseInfo, requestInfo, includedRequestInfo, resourceType, optsParams, optsParamsRequired, docType, includeWrapper, isList, sinceVersion, }) => {
    const postListTemplatePath = (0, path_1.join)(__dirname, 'postList-ts.handlebars');
    const postListTemplate = (0, handlebarsUtil_1.compileTemplateFile)(postListTemplatePath);
    const generatedFunction = postListTemplate({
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
exports.postListApiFunction = postListApiFunction;
