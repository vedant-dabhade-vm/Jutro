import type { OpenAPIV3 } from 'openapi-types';
import type { ApiFunctionGenerator, ImportedType, ParamsList } from '../../../types';
import { PathItemObjectWithLookup } from './buildApi';
type PathMethod = {
    method: string;
    successCode: string;
    resourceType?: string;
    allowForCompositeApi?: boolean;
    docType?: OpenAPIV3.MediaTypeObject;
};
declare const resolveReference: (ref: string, schemaFile: OpenAPIV3.Document) => OpenAPIV3.ParameterObject | OpenAPIV3.BaseSchemaObject;
declare const getParamsList: (pathParams: (OpenAPIV3.ReferenceObject | OpenAPIV3.ParameterObject)[] | undefined, schemaFile: OpenAPIV3.Document, paramInfoIn: string) => ParamsList;
declare const generateMethodUrl: (path: string) => string;
declare const resolveDataAttributesReference: (ref: string | undefined, schemaFile: OpenAPIV3.Document) => string | undefined;
declare const detectPathMethods: (pathInfo: OpenAPIV3.PathItemObject, schemaFile: OpenAPIV3.Document) => Array<PathMethod>;
declare const generateOpenapiTypesAndFunction: ({ target, schemaFile, pathInfo, resourceType, path, docType, method, responseNum, messages, apiFunctionGeneratorCallback, typesDirectory, domainName, isList, }: {
    target: string;
    schemaFile: OpenAPIV3.Document;
    pathInfo: PathItemObjectWithLookup;
    resourceType: string | undefined;
    path: string;
    docType: OpenAPIV3.MediaTypeObject | undefined;
    method: string;
    responseNum: string;
    messages: {
        requestDesc1?: string;
        requestDesc2?: string;
        responseDesc1?: string;
        responseDesc2?: string;
        includedDescMsg?: string;
    };
    apiFunctionGeneratorCallback: ApiFunctionGenerator;
    typesDirectory: string;
    domainName: string;
    isList?: boolean | undefined;
}) => {
    generatedMethod: string;
    importsForMethod: ImportedType | undefined;
};
declare const buildGeneralizedPath: (path: string) => string;
declare const isAllowedFunction: (target: string, domainName: string, operationId: string) => boolean;
export { detectPathMethods, getParamsList, generateOpenapiTypesAndFunction, generateMethodUrl, resolveDataAttributesReference, resolveReference, buildGeneralizedPath, isAllowedFunction, };
