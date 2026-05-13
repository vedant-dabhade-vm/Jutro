"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getListApiFunction = void 0;
const path_1 = require("path");
const handlebarsUtil_1 = require("../../../../utils/handlebarsUtil");
const getListApiFunction = ({ domainName, methodName, methodPath, methodUrl, methodParams, description, responseInfo, requestInfo, includedRequestInfo, resourceType, optsParams, optsParamsRequired, docType, includeWrapper, isList, sinceVersion, }) => {
    const getListTemplatePath = (0, path_1.join)(__dirname, 'getList-ts.handlebars');
    const getListTemplate = (0, handlebarsUtil_1.compileTemplateFile)(getListTemplatePath);
    const generatedFunction = getListTemplate({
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
exports.getListApiFunction = getListApiFunction;
