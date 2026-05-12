"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateUtilsForEntity = void 0;
const path_1 = __importDefault(require("path"));
const getNormalizedRelativePath_1 = require("../common/getNormalizedRelativePath");
const handlebarsUtils_1 = require("../common/handlebarsUtils");
const tsmorphUtils_1 = require("../common/tsmorphUtils");
const uiComponentsMapping_1 = require("./uiComponentsMapping");
const generateUtilsForEntity = ({ digitalSdkPath, entityName, entityOutputPath, domainName, sdkTsMorphProject, entityUsesJobLinesState, dangerouslyForceEntityFieldGeneration, }) => __awaiter(void 0, void 0, void 0, function* () {
    const entitySchema = yield getEntitySchema(digitalSdkPath, entityName);
    const sdkRelativePathFromFiles = (0, getNormalizedRelativePath_1.getNormalizedRelativePath)(entityOutputPath, digitalSdkPath);
    const sdkEntitySchemaFunctionReturnType = getEntitySchemaFunctionReturnType(entityName, domainName, sdkTsMorphProject);
    const sdkEntityFields = getEntityFields(entityName, domainName, sdkTsMorphProject, sdkEntitySchemaFunctionReturnType, entitySchema, dangerouslyForceEntityFieldGeneration);
    const sdkEntityCoverageTerms = getCoverageTerms(entityName, domainName, sdkTsMorphProject, sdkEntitySchemaFunctionReturnType, entitySchema);
    const sdkEntityScheduledItemProperties = getScheduledItemProperties(entityName, domainName, sdkTsMorphProject, sdkEntitySchemaFunctionReturnType, entitySchema);
    const sdkEntityCoverages = getEntitySchemaFunctionReturnedCoverages(entityName, domainName, sdkTsMorphProject, entitySchema);
    const useEntityHookHasFieldHelpers = sdkEntityFields !== null && sdkEntityFields.length > 0;
    const useEntityHookHasTermsHelpers = sdkEntityCoverageTerms !== null && sdkEntityCoverageTerms.length > 0;
    const useEntityHookHasScheduledItemPropertiesHelpers = sdkEntityScheduledItemProperties !== null &&
        sdkEntityScheduledItemProperties.length > 0;
    const useEntityHookHasCoveragesGroupHelpers = sdkEntityCoverages !== null && sdkEntityCoverages.length > 0;
    const fieldsWithComponent = getFieldsWithComponents(sdkEntityFields, sdkEntityCoverageTerms, sdkEntityScheduledItemProperties);
    (0, handlebarsUtils_1.writeFileFromHandlebarsTemplate)({
        templatePath: path_1.default.resolve(__dirname, 'indexTemplate.ts.handlebars'),
        templateInputObject: {
            entityName,
            entitySdkPath: `${sdkRelativePathFromFiles}/${domainName}/${entityName}`,
            entitySchemaType: sdkEntitySchemaFunctionReturnType,
            callSchemaFunctionWithJobData: getEntitySchemaFunctionHasNestedRules(entityName, domainName, sdkTsMorphProject),
            useEntityHookHasFieldHelpers,
            useEntityHookHasTermsHelpers,
            useEntityHookHasScheduledItemPropertiesHelpers,
            useEntityHookHasCoveragesGroupHelpers,
            hasFieldComponents: fieldsWithComponent.length > 0,
            entityUsesJobLinesState,
            importJSONSchemaWithFieldsForCasting: sdkEntitySchemaFunctionReturnType === 'JSONSchemaCoverage',
        },
        outputPath: path_1.default.join(entityOutputPath, 'index.tsx'),
    });
    if (entityUsesJobLinesState) {
        (0, handlebarsUtils_1.writeFileFromHandlebarsTemplate)({
            templatePath: path_1.default.resolve(__dirname, 'stateUtilsTemplate.ts.handlebars'),
            templateInputObject: {
                entityName,
                entitySdkPath: `${sdkRelativePathFromFiles}/${domainName}/${entityName}`,
            },
            outputPath: path_1.default.join(entityOutputPath, 'stateUtils.ts'),
        });
    }
    if (useEntityHookHasFieldHelpers) {
        (0, handlebarsUtils_1.writeFileFromHandlebarsTemplate)({
            templatePath: path_1.default.resolve(__dirname, 'fieldUtilsTemplate.ts.handlebars'),
            outputPath: path_1.default.join(entityOutputPath, 'fieldUtils.ts'),
            templateInputObject: {
                entityName,
                entitySdkPath: `${sdkRelativePathFromFiles}/${domainName}/${entityName}`,
                entityFields: sdkEntityFields.map(field => field.fieldName),
            },
        });
    }
    if (useEntityHookHasTermsHelpers) {
        (0, handlebarsUtils_1.writeFileFromHandlebarsTemplate)({
            templatePath: path_1.default.resolve(__dirname, 'termUtilsTemplate.ts.handlebars'),
            outputPath: path_1.default.join(entityOutputPath, 'termUtils.ts'),
            templateInputObject: {
                entityName,
                entitySdkPath: `${sdkRelativePathFromFiles}/${domainName}/${entityName}`,
                entityTerms: sdkEntityCoverageTerms,
            },
        });
    }
    if (useEntityHookHasScheduledItemPropertiesHelpers) {
        (0, handlebarsUtils_1.writeFileFromHandlebarsTemplate)({
            templatePath: path_1.default.resolve(__dirname, 'scheduledItemPropUtilsTemplate.ts.handlebars'),
            outputPath: path_1.default.join(entityOutputPath, 'scheduledItemPropUtils.ts'),
            templateInputObject: {
                entityName,
                entitySdkPath: `${sdkRelativePathFromFiles}/${domainName}/${entityName}`,
                scheduledItemProperties: sdkEntityScheduledItemProperties,
            },
        });
    }
    if (useEntityHookHasCoveragesGroupHelpers) {
        (0, handlebarsUtils_1.writeFileFromHandlebarsTemplate)({
            templatePath: path_1.default.resolve(__dirname, 'coverageGroupUtilsTemplate.ts.handlebars'),
            outputPath: path_1.default.join(entityOutputPath, 'coverageGroupUtils.ts'),
            templateInputObject: {
                entityName,
                entitySdkPath: `${sdkRelativePathFromFiles}/${domainName}/${entityName}`,
                entityCoverages: sdkEntityCoverages,
            },
        });
    }
    if (fieldsWithComponent.length > 0) {
        const { new: newImports, root: rootImports, internal: internalImports, } = getUniqueUsedJutroImports(fieldsWithComponent.map(field => field.uiData));
        (0, handlebarsUtils_1.writeFileFromHandlebarsTemplate)({
            templatePath: path_1.default.resolve(__dirname, 'fieldComponentsTemplate.ts.handlebars'),
            outputPath: path_1.default.join(entityOutputPath, 'fieldComponents.tsx'),
            templateInputObject: {
                entityName,
                entitySdkPath: `${sdkRelativePathFromFiles}/${domainName}/${entityName}`,
                fieldComponents: fieldsWithComponent,
                usedJutroRootImports: rootImports,
                usedJutroNewImports: newImports,
                usedJutroInternalImports: internalImports,
                hasRootImports: rootImports.length > 0,
                hasNewImports: newImports.length > 0,
                hasInternalImports: internalImports.length > 0,
            },
        });
    }
});
exports.generateUtilsForEntity = generateUtilsForEntity;
const getFieldsWithComponents = (sdkEntityFields, sdkEntityCoverageTerms, sdkEntityScheduledItemProperties) => [
    ...(sdkEntityFields !== null && sdkEntityFields !== void 0 ? sdkEntityFields : []),
    ...(sdkEntityCoverageTerms !== null && sdkEntityCoverageTerms !== void 0 ? sdkEntityCoverageTerms : []),
    ...(sdkEntityScheduledItemProperties !== null && sdkEntityScheduledItemProperties !== void 0 ? sdkEntityScheduledItemProperties : []),
].reduce((acc, field) => {
    if (field.uiData) {
        if ('termName' in field) {
            acc.push({
                fieldName: field.termName,
                isTerm: true,
                uiData: field.uiData,
            });
        }
        else if ('propertyName' in field) {
            acc.push({
                fieldName: field.propertyName,
                isScheduledItemProperty: true,
                uiData: field.uiData,
            });
        }
        else {
            acc.push({
                fieldName: field.fieldName,
                isField: true,
                uiData: field.uiData,
            });
        }
    }
    return acc;
}, []);
const getEntitySchemaFunctionReturnType = (entityName, domainName, sdkTsMorphProject) => {
    const schemaFunctionType = (0, tsmorphUtils_1.getNamedExportType)({
        project: sdkTsMorphProject,
        filePath: path_1.default.join(domainName, entityName, 'index.ts'),
        exportName: `get${entityName}Schema`,
    });
    const schemaFunctionReturnType = (0, tsmorphUtils_1.getReturnTypeFromFunctionType)({
        functionType: schemaFunctionType,
    });
    const schemaFunctionReturnedSchemaType = (0, tsmorphUtils_1.getPropertyTypeFromObjectType)({
        objectType: schemaFunctionReturnType,
        propertyName: 'schema',
    });
    const JSONSchemaWithFieldsType = (0, tsmorphUtils_1.getNamedExportType)({
        project: sdkTsMorphProject,
        filePath: `index.ts`,
        exportName: `JSONSchemaWithFields`,
    });
    const JSONSchemaCoverageType = (0, tsmorphUtils_1.getNamedExportType)({
        project: sdkTsMorphProject,
        filePath: `index.ts`,
        exportName: `JSONSchemaCoverage`,
    });
    const JSONSchemaScheduledItemType = (0, tsmorphUtils_1.getNamedExportType)({
        project: sdkTsMorphProject,
        filePath: `index.ts`,
        exportName: `JSONSchemaScheduledItem`,
    });
    if (schemaFunctionReturnedSchemaType === JSONSchemaWithFieldsType) {
        return 'JSONSchemaWithFields';
    }
    if (schemaFunctionReturnedSchemaType === JSONSchemaCoverageType) {
        return 'JSONSchemaCoverage';
    }
    if (schemaFunctionReturnedSchemaType === JSONSchemaScheduledItemType) {
        return 'JSONSchemaScheduledItem';
    }
    return 'JSONSchemaGW';
};
const getEntitySchemaFunctionHasNestedRules = (entityName, domainName, sdkTsMorphProject) => {
    const schemaFunctionType = (0, tsmorphUtils_1.getNamedExportType)({
        project: sdkTsMorphProject,
        filePath: path_1.default.join(domainName, entityName, 'index.ts'),
        exportName: `get${entityName}Schema`,
    });
    const schemaFunctionParameterType = (0, tsmorphUtils_1.getFirstParameterTypeFromFunctionType)({
        functionType: schemaFunctionType,
    });
    return (schemaFunctionParameterType.getProperty('disableNestedRules') !==
        undefined);
};
const getEntitySchemaFunctionReturnedCoverages = (entityName, domainName, sdkTsMorphProject, entitySchema) => {
    const schemaFunctionType = (0, tsmorphUtils_1.getNamedExportType)({
        project: sdkTsMorphProject,
        filePath: path_1.default.join(domainName, entityName, 'index.ts'),
        exportName: `get${entityName}Schema`,
    });
    const schemaFunctionReturnType = (0, tsmorphUtils_1.getReturnTypeFromFunctionType)({
        functionType: schemaFunctionType,
    });
    const coverages = (0, tsmorphUtils_1.getPropertyTypeFromObjectType)({
        objectType: schemaFunctionReturnType,
        propertyName: 'coverages',
    });
    if (coverages) {
        const coverageNamesAndHasTerms = coverages
            .getProperties()
            .map(property => {
            const covTerms = getCoverageTerms(`${property.getName()}_Coverage`, domainName, sdkTsMorphProject, 'JSONSchemaCoverage', entitySchema);
            return {
                coverageName: property.getName(),
                hasTerms: covTerms !== null && covTerms.length > 0,
            };
        });
        return coverageNamesAndHasTerms;
    }
    return [];
};
const getUniqueUsedJutroImports = (fields) => {
    const rootSet = new Set();
    const newSet = new Set();
    const internalSet = new Set();
    fields.forEach(field => {
        var _a, _b, _c;
        const imports = (0, uiComponentsMapping_1.getImportsForField)(field);
        (_a = imports.root) === null || _a === void 0 ? void 0 : _a.forEach(importName => rootSet.add(importName));
        (_b = imports.new) === null || _b === void 0 ? void 0 : _b.forEach(importName => newSet.add(importName));
        (_c = imports.internal) === null || _c === void 0 ? void 0 : _c.forEach(importName => internalSet.add(importName));
    });
    return {
        root: Array.from(rootSet),
        new: Array.from(newSet),
        internal: Array.from(internalSet),
    };
};
const getEntityFields = (entityName, domainName, sdkTsMorphProject, sdkEntitySchemaFunctionReturnType, entitySchema, dangerouslyForceEntityFieldGeneration) => {
    if (entitySchema) {
        const entityType = (0, tsmorphUtils_1.getNamedExportType)({
            project: sdkTsMorphProject,
            filePath: path_1.default.join(domainName, entityName, 'index.ts'),
            exportName: `${entityName}`,
        });
        if (sdkEntitySchemaFunctionReturnType === 'JSONSchemaWithFields' ||
            (sdkEntitySchemaFunctionReturnType === 'JSONSchemaGW' &&
                dangerouslyForceEntityFieldGeneration)) {
            return entityType
                .getProperties()
                .map(property => {
                var _a;
                const fieldName = property.getName();
                const fieldSchema = (_a = entitySchema
                    .properties) === null || _a === void 0 ? void 0 : _a[fieldName];
                const uiData = (0, uiComponentsMapping_1.getUIdataForField)(property, fieldSchema);
                return {
                    fieldName,
                    uiData,
                };
            })
                .filter(result => result !== null);
        }
        if (sdkEntitySchemaFunctionReturnType === 'JSONSchemaCoverage') {
            const fieldName = 'selected';
            const property = entityType.getProperty(fieldName);
            const fieldSchema = entitySchema.properties[fieldName];
            if (property && fieldSchema) {
                const uiData = (0, uiComponentsMapping_1.getUIdataForField)(property, fieldSchema);
                return [{ fieldName, uiData }];
            }
        }
    }
    return null;
};
const getCoverageTerms = (entityName, domainName, sdkTsMorphProject, sdkEntitySchemaFunctionReturnType, entitySchema) => {
    if (sdkEntitySchemaFunctionReturnType === 'JSONSchemaCoverage') {
        const coverageSchemaType = (0, tsmorphUtils_1.getNamedExportType)({
            project: sdkTsMorphProject,
            filePath: path_1.default.join(domainName, entityName, 'index.ts'),
            exportName: `${entityName}`,
        });
        const termsType = (0, tsmorphUtils_1.getPropertyTypeFromObjectType)({
            objectType: coverageSchemaType,
            propertyName: 'terms',
        });
        if (termsType) {
            return termsType
                .getProperties()
                .map(termSymbol => {
                var _a, _b, _c, _d;
                const termType = (0, tsmorphUtils_1.getTypeFromSymbol)({
                    objectType: termSymbol,
                });
                const termName = termSymbol.getName();
                const valuePropFieldSymbol = termType
                    .getProperties()
                    .find(field => [
                    'bigDecimalValue',
                    'booleanValue',
                    'choiceValue',
                    'dateTimeValue',
                    'dateValue',
                    'directValue',
                    'stringValue',
                    'typekeyValue',
                ].includes(field.getName()));
                const valuePropFieldName = valuePropFieldSymbol === null || valuePropFieldSymbol === void 0 ? void 0 : valuePropFieldSymbol.getName();
                const valuePropFieldSchema = (_d = (_c = (_b = (_a = entitySchema.properties.terms) === null || _a === void 0 ? void 0 : _a.properties) === null || _b === void 0 ? void 0 : _b[termName]) === null || _c === void 0 ? void 0 : _c.properties) === null || _d === void 0 ? void 0 : _d[valuePropFieldName];
                const uiData = (0, uiComponentsMapping_1.getUIdataForField)(valuePropFieldSymbol, valuePropFieldSchema);
                return {
                    termName,
                    valuePropField: valuePropFieldName,
                    uiData,
                };
            })
                .filter(term => term.valuePropField);
        }
    }
    return null;
};
const getScheduledItemProperties = (entityName, domainName, sdkTsMorphProject, sdkEntitySchemaFunctionReturnType, entitySchema) => {
    if (sdkEntitySchemaFunctionReturnType === 'JSONSchemaScheduledItem') {
        const scheduledItemSchemaType = (0, tsmorphUtils_1.getNamedExportType)({
            project: sdkTsMorphProject,
            filePath: path_1.default.join(domainName, entityName, 'index.ts'),
            exportName: `${entityName}`,
        });
        const propertiesObjectType = (0, tsmorphUtils_1.getPropertyTypeFromObjectType)({
            objectType: scheduledItemSchemaType,
            propertyName: 'properties',
        });
        if (propertiesObjectType) {
            return propertiesObjectType
                .getProperties()
                .map(scheduledItemPropertySymbol => {
                var _a, _b, _c, _d, _e;
                const scheduledItemPropertyType = (0, tsmorphUtils_1.getTypeFromSymbol)({
                    objectType: scheduledItemPropertySymbol,
                });
                const scheduledItemPropertyName = scheduledItemPropertySymbol.getName();
                const valuePropFieldSymbol = scheduledItemPropertyType
                    .getProperties()
                    .find(field => [
                    'booleanValue',
                    'choiceValue',
                    'dateOnlyValue',
                    'dateTimeValue',
                    'decimalValue',
                    'integerValue',
                    'locationValue',
                    'partyValue',
                    'stringValue',
                    'typekeyValue',
                ].includes(field.getName()));
                const valuePropFieldName = valuePropFieldSymbol.getName();
                const valuePropFieldSchema = (_e = (_d = (_c = (_b = (_a = entitySchema.properties) === null || _a === void 0 ? void 0 : _a.properties) === null || _b === void 0 ? void 0 : _b.properties) === null || _c === void 0 ? void 0 : _c[scheduledItemPropertyName]) === null || _d === void 0 ? void 0 : _d.properties) === null || _e === void 0 ? void 0 : _e[valuePropFieldName];
                const uiData = (0, uiComponentsMapping_1.getUIdataForField)(valuePropFieldSymbol, valuePropFieldSchema);
                return {
                    propertyName: scheduledItemPropertyName,
                    valuePropField: valuePropFieldName,
                    uiData,
                };
            })
                .filter(scheduledItemProperty => scheduledItemProperty.valuePropField);
        }
    }
    return null;
};
const getEntitySchema = (digitalSdkPath, entityName) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const entityPath = path_1.default.resolve(process.cwd(), digitalSdkPath, 'schema', 'schemas', `${entityName}.ts`);
    const entityImport = yield (_a = entityPath, Promise.resolve().then(() => __importStar(require(_a))));
    return entityImport[`${entityName}Schema`];
});
