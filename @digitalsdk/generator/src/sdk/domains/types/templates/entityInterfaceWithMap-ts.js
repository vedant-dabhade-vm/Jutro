"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateEntityInterfaceWithMapFile = void 0;
// This generator is based on the openapi 3 Spec: https://swagger.io/specification/
const fs_extra_1 = require("fs-extra");
const path_1 = require("path");
const fileUtils_1 = require("../../../../utils/fileUtils");
const handlebarsUtil_1 = require("../../../../utils/handlebarsUtil");
const schemaUtils_1 = require("../../utils/schemaUtils");
const typesUtil_1 = require("../typesUtil");
const generateEntityInterfaceWithMapFile = ({ destinationDirPath, schemaName, schema, otherSchemas, }) => {
    const entityInterfaceWithMapTemplatePath = (0, path_1.join)(fileUtils_1.typesTemplatesPath, 'entityInterfaceWithMap-ts.handlebars');
    const entityInterfaceWithMapTemplate = (0, handlebarsUtil_1.compileTemplateFile)(entityInterfaceWithMapTemplatePath);
    const entityDefinition = generateEntityInterfaceWithMapDefinition(schemaName, schema, otherSchemas, destinationDirPath);
    const generatedString = entityInterfaceWithMapTemplate(entityDefinition);
    if (generatedString) {
        (0, fs_extra_1.writeFileSync)((0, path_1.join)(destinationDirPath, `${(0, schemaUtils_1.sanitizeSchemaName)(schemaName)}.ts`), generatedString);
    }
    return entityDefinition;
};
exports.generateEntityInterfaceWithMapFile = generateEntityInterfaceWithMapFile;
const generateEntityInterfaceWithMapDefinition = (schemaName, schema, otherSchemas, destinationDirPath) => {
    const property = schema.additionalProperties;
    const referencedType = (0, typesUtil_1.getSchemaPropertyType)({
        propertySchema: property,
        otherSchemas,
        schemaName,
        destinationDirPath,
    });
    const propertyDefinition = `[key: string]: ${referencedType.propType};`;
    const imports = referencedType.importType &&
        !(referencedType.importType.sanitizedName === schemaName)
        ? [referencedType.importType.sanitizedName]
        : [];
    return {
        schemaName,
        schema,
        imports,
        propertyDefinition,
    };
};
