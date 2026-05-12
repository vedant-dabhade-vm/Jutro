"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sanitizePropertyName = exports.sanitizeSchemaName = exports.isCoverageRelatedSchema = exports.getAllSchemaRefsForAjvGeneration = exports.getAllSchemaReferences = exports.getSchemaReferences = void 0;
const lodash_1 = require("lodash");
const loggingUtil_1 = require("../../../utils/loggingUtil");
const getSchemaReferences = (currentSchema) => {
    const currentSchema7 = currentSchema;
    const allProperties = getAllProperties(currentSchema7);
    return getInnerReferences(allProperties);
};
exports.getSchemaReferences = getSchemaReferences;
const getAllProperties = (schema) => (Object.assign(Object.assign({}, (schema.properties ? schema.properties : null)), (schema.additionalProperties
    ? { additionalProperties: schema.additionalProperties }
    : null)));
const getInnerReferences = (schema) => {
    let allRefsClone = [];
    Object.values(schema).forEach(value => {
        if (value && typeof value === 'object') {
            if (value.$ref) {
                const { $ref } = value;
                const schemaName = $ref.replace('#/definitions/', '');
                allRefsClone.push({ name: schemaName, isEditionSchema: true });
            }
            if (value.properties || value.additionalProperties) {
                allRefsClone = [...allRefsClone, ...(0, exports.getSchemaReferences)(value)];
            }
        }
    });
    return allRefsClone;
};
const getAllSchemaReferences = (schema, definitions, referenceMap = {}, schemaForEditionRefs) => {
    if (referenceMap[schema]) {
        return referenceMap[schema];
    }
    let innerRefs = [];
    const schemaDefinition = getSchemaDefintions(schema, definitions, schemaForEditionRefs);
    if (!schemaDefinition && typeof schemaDefinition !== 'boolean') {
        // GER: this should throw due to invalid schema once CC has been fixed
        (0, loggingUtil_1.logRed)(`Cannot find schema: ${schema}`);
        return innerRefs;
    }
    innerRefs = (0, exports.getSchemaReferences)(schemaDefinition);
    innerRefs.forEach(ref => {
        const subSchemaReferences = (0, exports.getAllSchemaReferences)(ref.name, definitions, referenceMap, schemaForEditionRefs);
        innerRefs = [...innerRefs, ...subSchemaReferences];
    });
    referenceMap[schema] = innerRefs;
    const innerRefsWithSchema = (0, lodash_1.uniqBy)(innerRefs, ref => ref.name)
        .filter(ref => definitions[ref.name] ||
        (schemaForEditionRefs && schemaForEditionRefs[ref.name]))
        .reduce((acc, ref) => [
        ...acc,
        {
            name: ref.name,
            isEditionSchema: definitions[ref.name] !== undefined,
        },
    ], []);
    return innerRefsWithSchema;
};
exports.getAllSchemaReferences = getAllSchemaReferences;
const getSchemaDefintions = (schema, definitions, baseSchemaDefinitions) => {
    if (definitions[schema]) {
        return definitions[schema];
    }
    if (baseSchemaDefinitions) {
        return baseSchemaDefinitions[schema];
    }
    return undefined;
};
const getAllSchemaRefsForAjvGeneration = (currentSchema, otherSchemas, currentRefs = {}) => {
    const currentSchema7 = currentSchema;
    let allRefs = Object.assign({}, currentRefs);
    const allProperties = getAllProperties(currentSchema7);
    Object.values(allProperties).forEach(value => {
        var _a;
        const valueWithRef = value;
        const $ref = valueWithRef.$ref || ((_a = valueWithRef.items) === null || _a === void 0 ? void 0 : _a.$ref);
        if ($ref) {
            const schemaName = $ref.replace('#/definitions/', '');
            if (!allRefs[schemaName]) {
                const referencedSchema = otherSchemas[schemaName];
                if (!referencedSchema) {
                    (0, loggingUtil_1.logRed)(`Referenced Schema not found: ${schemaName}. This schema will not be validated by the generated validation functions`);
                }
                const schemaToUseForReference = referencedSchema !== null && referencedSchema !== void 0 ? referencedSchema : mockSchema;
                allRefs = Object.assign(Object.assign({}, allRefs), { [schemaName]: schemaToUseForReference });
                allRefs = Object.assign(Object.assign({}, allRefs), (0, exports.getAllSchemaRefsForAjvGeneration)(schemaToUseForReference, otherSchemas, allRefs));
            }
        }
        else if (valueWithRef.properties) {
            allRefs = Object.assign(Object.assign({}, allRefs), (0, exports.getAllSchemaRefsForAjvGeneration)(valueWithRef, otherSchemas, allRefs));
        }
    });
    return allRefs;
};
exports.getAllSchemaRefsForAjvGeneration = getAllSchemaRefsForAjvGeneration;
const mockSchema = {
    type: 'object',
    properties: {
        id: {
            title: 'ID',
            description: 'The unique identifier of the referenced element',
            type: 'string',
        },
    },
};
const isCoverageRelatedSchema = (schemaName) => schemaName.endsWith('_Coverages') ||
    schemaName.endsWith('_Coverage') ||
    schemaName.endsWith('_Item');
exports.isCoverageRelatedSchema = isCoverageRelatedSchema;
const sanitizeSchemaName = (schemaName) => schemaName === null || schemaName === void 0 ? void 0 : schemaName.replaceAll('-', '');
exports.sanitizeSchemaName = sanitizeSchemaName;
const sanitizePropertyName = (propertyName) => (propertyName === null || propertyName === void 0 ? void 0 : propertyName.includes('-')) || (propertyName === null || propertyName === void 0 ? void 0 : propertyName.includes(' '))
    ? `"${propertyName}"`
    : propertyName;
exports.sanitizePropertyName = sanitizePropertyName;
