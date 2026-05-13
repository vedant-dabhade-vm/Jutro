"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSchemaPropertyType = exports.generateBatchSubRequestTypes = exports.generateTypescriptInterfaceFileForSchema = void 0;
const fs_1 = require("fs");
const lodash_1 = require("lodash");
const path_1 = require("path");
const reportUtils_1 = require("../utils/reportUtils");
const schemaUtils_1 = require("../utils/schemaUtils");
const batch_types_ts_1 = require("./templates/batch-types-ts");
const entityInterface_ts_1 = require("./templates/entityInterface-ts");
const entityInterfaceWithMap_ts_1 = require("./templates/entityInterfaceWithMap-ts");
const generateTypescriptInterfaceFileForSchema = ({ destinationDirPath, schemaName, schema, otherSchemas, }) => {
    if (!(0, fs_1.existsSync)((0, path_1.join)(destinationDirPath, `${(0, schemaUtils_1.sanitizeSchemaName)(schemaName)}.ts`))) {
        if (schema.additionalProperties) {
            (0, entityInterfaceWithMap_ts_1.generateEntityInterfaceWithMapFile)({
                schemaName,
                schema,
                otherSchemas,
                destinationDirPath,
            });
        }
        else {
            (0, entityInterface_ts_1.generateEntityInterfaceFile)({
                schemaName,
                schema,
                otherSchemas,
                destinationDirPath,
            });
        }
    }
};
exports.generateTypescriptInterfaceFileForSchema = generateTypescriptInterfaceFileForSchema;
const generateBatchSubRequestTypes = (tempWorkSpacePath, report) => __awaiter(void 0, void 0, void 0, function* () {
    const reportWithoutComposite = (0, reportUtils_1.filterCompositeAndBatchFromReport)(report);
    yield (0, batch_types_ts_1.generateBatchRequestTypes)(tempWorkSpacePath, reportWithoutComposite);
});
exports.generateBatchSubRequestTypes = generateBatchSubRequestTypes;
// Note: type mapping is based on the openapi 3 spec: https://swagger.io/docs/specification/data-models/data-types/
const getSchemaPropertyType = ({ propertySchema, otherSchemas, schemaName, schema, propertyName, isParameterSchema = false, destinationDirPath, }) => {
    var _a;
    if (propertySchema.enum) {
        const enumName = (0, schemaUtils_1.sanitizeSchemaName)(`${schemaName}${(0, lodash_1.upperFirst)(propertyName)}Enum`);
        return {
            propType: enumName,
            docType: isParameterSchema ? enumName : 'string',
        };
    }
    if (propertySchema.oneOf) {
        return {
            propType: 'unknown',
            docType: 'object',
        };
    }
    switch (propertySchema.type) {
        case 'string':
            return (propertySchema === null || propertySchema === void 0 ? void 0 : propertySchema.format) === 'binary'
                ? { propType: 'Blob', docType: 'Blob' }
                : { propType: 'string', docType: 'string' };
        case 'integer':
            return { propType: 'number', docType: 'number' };
        case 'array': {
            const typeForItem = propertySchema.items
                ? (0, exports.getSchemaPropertyType)({
                    propertySchema: propertySchema.items,
                    otherSchemas,
                    schemaName,
                    schema,
                    propertyName,
                    destinationDirPath,
                })
                : undefined;
            return {
                propType: `Array<${typeForItem === null || typeForItem === void 0 ? void 0 : typeForItem.propType}>`,
                docType: `Array<${typeForItem === null || typeForItem === void 0 ? void 0 : typeForItem.docType}>`,
                arrayItemType: typeForItem === null || typeForItem === void 0 ? void 0 : typeForItem.propType,
                importType: typeForItem === null || typeForItem === void 0 ? void 0 : typeForItem.importType,
            };
        }
        case undefined: {
            const propertySummary = ((_a = propertySchema.$ref) === null || _a === void 0 ? void 0 : _a.startsWith('#/definitions/'))
                ? resolveEntitySchemaReference(propertySchema)
                : resolveOpenApiSchemaReference(schemaName, propertySchema, otherSchemas);
            // Side effect: this will write to a file, could move this up a level and call generateEntityInterfaceDefinition for all imports
            if (propertySummary.importType &&
                destinationDirPath &&
                propertySummary.importType.sanitizedName !== schemaName) {
                (0, exports.generateTypescriptInterfaceFileForSchema)({
                    schemaName: propertySummary.importType.sanitizedName,
                    destinationDirPath,
                    otherSchemas,
                    schema: otherSchemas[propertySummary.importType.sanitizedName] ||
                        otherSchemas[propertySummary.importType.originalName],
                });
            }
            return propertySummary;
        }
        case 'object':
            if ((0, schemaUtils_1.isCoverageRelatedSchema)(schemaName)) {
                return Object.keys(propertySchema.properties || {}).length > 0
                    ? {
                        objectKeys: Object.keys(propertySchema.properties || {}),
                        docType: 'object',
                    }
                    : {
                        propType: '{}',
                        docType: 'object',
                    };
            }
            return {
                propType: 'Record<string, unknown>',
                docType: 'object',
            };
        case 'number':
        case 'boolean':
            return {
                propType: (0, schemaUtils_1.sanitizeSchemaName)(propertySchema.type),
                docType: (0, schemaUtils_1.sanitizeSchemaName)(propertySchema.type),
            };
        default:
            throw Error(`schema type: ${propertySchema.type}, in schema: ${schemaName}, is not a supported Openapi type: https://swagger.io/docs/specification/data-models/data-types/`);
    }
};
exports.getSchemaPropertyType = getSchemaPropertyType;
const resolveOpenApiSchemaReference = (schemaName, propertySchema, otherSchemas) => {
    var _a, _b, _c, _d, _e, _f;
    const ref = propertySchema.$ref
        ? propertySchema.$ref.replace('#/components/schemas/', '')
        : '';
    if (!(((_a = otherSchemas[ref]) === null || _a === void 0 ? void 0 : _a.properties) ||
        ((_b = otherSchemas[ref]) === null || _b === void 0 ? void 0 : _b.additionalProperties))) {
        const worthlessRefDescription = (_c = otherSchemas[ref]) === null || _c === void 0 ? void 0 : _c.description;
        return {
            propType: 'Record<string, unknown>',
            docType: 'object',
            docDescription: worthlessRefDescription,
        };
    }
    const rootSchemaReference = (_f = (_e = (_d = otherSchemas[ref].properties) === null || _d === void 0 ? void 0 : _d.attributes) === null || _e === void 0 ? void 0 : _e.$ref) === null || _f === void 0 ? void 0 : _f.replace('#/components/schemas/', '');
    // https://docs.guidewire.com/cloud/pc/202302/cloudapibf/cloudAPI/topics/101-Fund/02-GETs/c_standard-payload-structures.html
    if (rootSchemaReference) {
        return {
            propType: schemaName.endsWith('Inclusions')
                ? `${(0, schemaUtils_1.sanitizeSchemaName)(rootSchemaReference)} & { uri?: string, method?: 'post' | 'patch', refid?: string }`
                : (0, schemaUtils_1.sanitizeSchemaName)(rootSchemaReference),
            docType: schemaName.endsWith('Inclusions')
                ? `${(0, schemaUtils_1.sanitizeSchemaName)(rootSchemaReference)} & { uri?: string, method?: 'post' | 'patch', refid?: string }`
                : (0, schemaUtils_1.sanitizeSchemaName)(rootSchemaReference),
            importType: {
                sanitizedName: (0, schemaUtils_1.sanitizeSchemaName)(rootSchemaReference),
                originalName: ref,
            },
        };
    }
    // Not a data envelope schema
    return {
        propType: (0, schemaUtils_1.sanitizeSchemaName)(ref),
        docType: (0, schemaUtils_1.sanitizeSchemaName)(ref),
        importType: {
            sanitizedName: (0, schemaUtils_1.sanitizeSchemaName)(ref),
            originalName: ref,
        },
    };
};
const resolveEntitySchemaReference = (propertySchema) => {
    const ref = propertySchema.$ref
        ? propertySchema.$ref.replace('#/definitions/', '')
        : '';
    return {
        propType: (0, schemaUtils_1.sanitizeSchemaName)(ref),
        docType: (0, schemaUtils_1.sanitizeSchemaName)(ref),
        importType: {
            sanitizedName: (0, schemaUtils_1.sanitizeSchemaName)(ref),
            originalName: ref,
        },
    };
};
