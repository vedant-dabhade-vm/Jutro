"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateEntityInterfaceFile = void 0;
// This generator is based on the openapi 3 Spec: https://swagger.io/specification/
const fs_extra_1 = require("fs-extra");
const lodash_1 = require("lodash");
const path_1 = require("path");
const fileUtils_1 = require("../../../../utils/fileUtils");
const handlebarsUtil_1 = require("../../../../utils/handlebarsUtil");
const schemaUtils_1 = require("../../utils/schemaUtils");
const typesUtil_1 = require("../typesUtil");
const generateEntityInterfaceFile = ({ destinationDirPath, schemaName, schema, otherSchemas, }) => {
    const entityInterfaceTemplatePath = (0, path_1.join)(fileUtils_1.typesTemplatesPath, 'entityInterface-ts.handlebars');
    const entityInterfaceTemplate = (0, handlebarsUtil_1.compileTemplateFile)(entityInterfaceTemplatePath);
    const entityDefinition = generateEntityInterfaceDefinition(schemaName, schema, otherSchemas, destinationDirPath);
    const generatedString = entityInterfaceTemplate(entityDefinition);
    if (generatedString) {
        (0, fs_extra_1.writeFileSync)((0, path_1.join)(destinationDirPath, `${(0, schemaUtils_1.sanitizeSchemaName)(schemaName)}.ts`), generatedString);
    }
    return entityDefinition;
};
exports.generateEntityInterfaceFile = generateEntityInterfaceFile;
const generateEntityInterfaceDefinition = (schemaName, schema, otherSchemas, destinationDirPath) => {
    var _a;
    const properties = Object.entries((_a = schema.properties) !== null && _a !== void 0 ? _a : {}).map(([propertyName, propertyValue]) => {
        var _a, _b, _c, _d, _e;
        const isOptional = !((_a = schema.required) === null || _a === void 0 ? void 0 : _a.includes(propertyName));
        // These lines are technically correct, JSON Schema for refs should not have description or other tags (based on the JSON Schema standard). We are missing out on some functionality by skipping them though
        const readOnly = !propertyValue.$ref ? propertyValue.readOnly : '';
        const nullable = !propertyValue.$ref
            ? propertyValue.nullable && propertyValue.type !== 'object'
            : '';
        const docDescription = !propertyValue.$ref
            ? propertyValue.description
            : undefined;
        const type = (0, typesUtil_1.getSchemaPropertyType)({
            propertySchema: propertyValue,
            otherSchemas,
            schemaName,
            schema,
            propertyName,
            destinationDirPath,
        });
        const enumValue = (_c = (_b = propertyValue === null || propertyValue === void 0 ? void 0 : propertyValue.items) === null || _b === void 0 ? void 0 : _b.enum) !== null && _c !== void 0 ? _c : propertyValue.enum;
        const enumName = (_d = type.arrayItemType) !== null && _d !== void 0 ? _d : type.propType;
        const enumDefinition = enumValue === null || enumValue === void 0 ? void 0 : enumValue.map(currentEnum => `${(0, schemaUtils_1.sanitizePropertyName)((0, lodash_1.upperFirst)(currentEnum))}: '${currentEnum}'`);
        return Object.assign(Object.assign({ name: (0, schemaUtils_1.sanitizePropertyName)(propertyName), readOnly,
            nullable,
            isOptional, objectKeys: type.objectKeys, propType: type.propType, importedType: type.importType, typeForDoc: type.docType, docDescription: (_e = (docDescription !== null && docDescription !== void 0 ? docDescription : type.docDescription)) === null || _e === void 0 ? void 0 : _e.split('\n') }, (enumDefinition && { enumName })), { enumDefinition });
    });
    const nestedProperties = Object.values(schema.properties || {}).find(property => property.properties);
    const extraDefinitions = Object.entries((nestedProperties === null || nestedProperties === void 0 ? void 0 : nestedProperties.properties) || {}).map(([definitionName, definitionProperties]) => generateEntityInterfaceDefinition(`${definitionName}_Definition`, definitionProperties, otherSchemas, destinationDirPath));
    const imports = properties
        .reduce((acc, prop) => {
        const { importedType } = prop;
        return importedType &&
            !acc.includes(importedType.sanitizedName) &&
            !(importedType.sanitizedName === schemaName)
            ? [...acc, (0, schemaUtils_1.sanitizeSchemaName)(importedType.sanitizedName)]
            : acc;
    }, [])
        .sort();
    const combinedImports = extraDefinitions === null || extraDefinitions === void 0 ? void 0 : extraDefinitions.reduce((acc, currentDefinition) => acc.concat(currentDefinition.imports), imports);
    const enumDefinitions = properties.reduce((acc, prop) => {
        const { enumName, enumDefinition } = prop;
        return enumDefinition
            ? [...acc, { enumName, enumDefinition }]
            : acc;
    }, []);
    return {
        schemaName: (0, schemaUtils_1.sanitizeSchemaName)(schemaName),
        schema,
        imports: extraDefinitions ? [...new Set(combinedImports)] : imports,
        properties,
        enumDefinitions,
        extraDefinitions,
    };
};
