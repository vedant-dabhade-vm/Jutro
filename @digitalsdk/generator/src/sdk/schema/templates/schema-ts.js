"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeSchemaFiles = void 0;
const fs_extra_1 = require("fs-extra");
const path_1 = require("path");
const handlebarsUtil_1 = require("../../../utils/handlebarsUtil");
const schemaUtils_1 = require("../../domains/utils/schemaUtils");
const writeSchemaFiles = (destinationDirPath, definitions, rawSchemas) => {
    const schemaTemplatePath = (0, path_1.resolve)(__dirname, 'schema-ts.handlebars');
    const schemaTemplate = (0, handlebarsUtil_1.compileTemplateFile)(schemaTemplatePath);
    Object.entries(definitions).forEach(([key, definition]) => {
        const refs = (0, schemaUtils_1.getAllSchemaReferences)(key, definitions, undefined, rawSchemas === null || rawSchemas === void 0 ? void 0 : rawSchemas.definitions);
        const sanitizedRefs = refs.map(ref => (Object.assign(Object.assign({}, ref), { name: (0, schemaUtils_1.sanitizeSchemaName)(ref.name), referenceName: (0, schemaUtils_1.sanitizePropertyName)(ref.name) })));
        const schemaFileContents = schemaTemplate({
            key: (0, schemaUtils_1.sanitizeSchemaName)(key),
            definition,
            refs: sanitizedRefs,
            schemaTsType: getSchemaTsType(definition, key),
        });
        const schemaModulePath = (0, path_1.join)(destinationDirPath, `${(0, schemaUtils_1.sanitizeSchemaName)(key)}.ts`);
        (0, fs_extra_1.writeFileSync)(schemaModulePath, schemaFileContents);
    });
};
exports.writeSchemaFiles = writeSchemaFiles;
const getSchemaTsType = (schema, schemaName) => {
    if (schemaName.endsWith('_Coverages')) {
        return 'JSONSchemaGW';
    }
    if (schemaName.endsWith('_Item')) {
        return 'JSONSchemaScheduledItem';
    }
    if (schemaName.endsWith('_Coverage')) {
        return 'JSONSchemaCoverage';
    }
    if (schema['x-gw-owningProducts']) {
        return 'JSONSchemaWithFields';
    }
    return 'JSONSchemaGW';
};
