"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateApiQueryFile = void 0;
const fs_extra_1 = require("fs-extra");
const lodash_1 = require("lodash");
const path_1 = require("path");
const handlebarsUtil_1 = require("../../../../utils/handlebarsUtil");
const schemaUtils_1 = require("../../utils/schemaUtils");
const typesUtil_1 = require("../typesUtil");
function isReferenceObject(par) {
    return (par === null || par === void 0 ? void 0 : par.$ref) !== undefined;
}
const generateApiQueryFile = (destinationDirPath, openapiString, domainName) => {
    var _a, _b, _c;
    const apiQueryTypesTemplatePath = (0, path_1.resolve)(__dirname, 'apiQueryTypes-ts.handlebars');
    const apiQueryTypesTemplate = (0, handlebarsUtil_1.compileTemplateFile)(apiQueryTypesTemplatePath);
    const allParameters = (_b = (_a = openapiString.components) === null || _a === void 0 ? void 0 : _a.parameters) !== null && _b !== void 0 ? _b : {};
    const apiQueryTypes = Object.values((_c = openapiString === null || openapiString === void 0 ? void 0 : openapiString.paths) !== null && _c !== void 0 ? _c : {}).reduce((acc, pathDefinition) => {
        const operationsWithParams = generateHandlebarsDefinitionForSinglePath(pathDefinition, allParameters);
        return [...acc, ...operationsWithParams];
    }, []);
    const enumDefinitions = apiQueryTypes.reduce((acc, queryTypes) => {
        const enumDefinitionsForParam = queryTypes.parameterDefinition.reduce((paramAcc, param) => {
            const { enumName, enumDefinition } = param;
            return enumDefinition
                ? [...paramAcc, { enumName, enumDefinition }]
                : paramAcc;
        }, []);
        return [...acc, ...enumDefinitionsForParam];
    }, []);
    const apiQueryTypesString = apiQueryTypesTemplate({
        apiQueryTypes: (0, lodash_1.sortBy)(apiQueryTypes, 'nameForSorting'),
        enumDefinitions,
    });
    if (apiQueryTypesString) {
        (0, fs_extra_1.writeFileSync)((0, path_1.join)(destinationDirPath, `${(0, lodash_1.upperFirst)(domainName)}QueryTypes.ts`), apiQueryTypesString);
    }
};
exports.generateApiQueryFile = generateApiQueryFile;
const generateHandlebarsDefinitionForSinglePath = (pathDefinition, allParameters) => {
    var _a, _b;
    const isUrlParam = (param) => {
        const parameterSchema = isReferenceObject(param)
            ? allParameters[(0, lodash_1.replace)(param.$ref, '#/components/parameters/', '')]
            : param;
        return parameterSchema.in === 'path';
    };
    const baseParamDefinitions = (_b = (_a = pathDefinition === null || pathDefinition === void 0 ? void 0 : pathDefinition.parameters) === null || _a === void 0 ? void 0 : _a.filter(param => !isUrlParam(param)).map(param => generateParameterDefinition(param, allParameters))) !== null && _b !== void 0 ? _b : [];
    const crudDefinitions = [
        pathDefinition.put,
        pathDefinition.patch,
        pathDefinition.post,
        pathDefinition.get,
        pathDefinition.delete,
    ];
    const operationsWithParams = crudDefinitions
        .filter(crud => crud === null || crud === void 0 ? void 0 : crud.parameters)
        .map(operation => {
        const { operationId, parameters, requestBody } = operation;
        const parameterDefinition = (parameters !== null && parameters !== void 0 ? parameters : [])
            .filter(param => !isUrlParam(param))
            .map(param => generateParameterDefinition(param, allParameters));
        const paramRef = (0, lodash_1.get)(requestBody, 'content.[application/json].schema.$ref') ||
            (0, lodash_1.get)(requestBody, 'content.[application/json].schema.$ref') ||
            '';
        const assignedSchema = (0, lodash_1.replace)(paramRef, '#/components/schemas/', '');
        // This is really just to prevent a breaking change. If we can change the type names then this will be simplified:
        const concatOperation = `${(0, lodash_1.upperFirst)(operationId)}Request` === assignedSchema ||
            Object.keys((0, lodash_1.get)(requestBody, 'content', {})).length > 1;
        const name = (0, schemaUtils_1.sanitizeSchemaName)(`${(0, lodash_1.upperFirst)(operationId)}${concatOperation ? 'Operation' : ''}`);
        return {
            typeName: `${name}Options`,
            parameterDefinition: [
                ...baseParamDefinitions,
                ...parameterDefinition,
            ],
            nameForSorting: name,
        };
    });
    return operationsWithParams;
};
const generateParameterDefinition = (param, allParameters) => {
    var _a, _b, _c;
    const parameterSchema = isReferenceObject(param)
        ? allParameters[(0, lodash_1.replace)(param.$ref, '#/components/parameters/', '')]
        : param;
    const isRequired = parameterSchema.required;
    const type = (0, typesUtil_1.getSchemaPropertyType)({
        propertySchema: parameterSchema.schema,
        otherSchemas: {},
        schemaName: '',
        propertyName: parameterSchema.name,
        isParameterSchema: true,
    });
    const enumValue = (_a = parameterSchema === null || parameterSchema === void 0 ? void 0 : parameterSchema.schema) === null || _a === void 0 ? void 0 : _a.enum;
    // This is different to the enums for regular types
    const enumDefinition = enumValue === null || enumValue === void 0 ? void 0 : enumValue.map(currentEnum => `${(0, lodash_1.upperFirst)((0, lodash_1.camelCase)((0, schemaUtils_1.sanitizePropertyName)(currentEnum)))}: '${currentEnum}'`);
    const propertyDefinition = `${(0, schemaUtils_1.sanitizePropertyName)(parameterSchema.name)}${!isRequired ? '?' : ''}: ${type.propType};`;
    return Object.assign(Object.assign({ propType: type.propType, importedType: type.importType, typeForDoc: type.docType, propertyDefinition, objectKeys: type.objectKeys, docDescription: ((_c = (_b = parameterSchema.description) !== null && _b !== void 0 ? _b : type.docDescription) !== null && _c !== void 0 ? _c : '').split('\n') }, (enumDefinition && { enumName: type.propType })), { enumDefinition });
};
