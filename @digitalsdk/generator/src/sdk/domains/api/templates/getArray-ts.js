"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getArrayApiFunction = void 0;
const path_1 = require("path");
const handlebarsUtil_1 = require("../../../../utils/handlebarsUtil");
const getArrayApiFunction = ({ domainName, methodName, methodPath, methodUrl, methodParams, description, responseInfo, requestInfo, includedRequestInfo, resourceType, optsParams, optsParamsRequired, docType, includeWrapper, isList, sinceVersion, }) => {
    const getArrayTemplatePath = (0, path_1.join)(__dirname, 'getArray-ts.handlebars');
    const getArrayTemplate = (0, handlebarsUtil_1.compileTemplateFile)(getArrayTemplatePath);
    const generatedFunction = getArrayTemplate({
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
exports.getArrayApiFunction = getArrayApiFunction;
