"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isJSONSchemaWithFields = exports.getEditionsForSchema = exports.generateSchemaIndexConfig = exports.generateSchemaFunctions = void 0;
const fs_extra_1 = require("fs-extra");
const path_1 = require("path");
const handlebarsUtil_1 = require("../../../../utils/handlebarsUtil");
const schemaUtils_1 = require("../../utils/schemaUtils");
const generateSchemaFunctions = (destinationDirPath, supportedDomains, config, rawSchemas, editionsGenerated, jsonSchemaWithFieldsDynamicCalculation = false) => {
    var _a;
    let domainsWithSchemas = [];
    let hasMultilineProducts;
    const { disableSchemaGeneration } = config;
    if (!disableSchemaGeneration) {
        const rawSchemaDefinitions = (_a = rawSchemas === null || rawSchemas === void 0 ? void 0 : rawSchemas.definitions) !== null && _a !== void 0 ? _a : {};
        supportedDomains.forEach(domainName => {
            const domainSchemaDirectory = (0, path_1.join)(destinationDirPath, domainName, 'schema');
            const typesDirectory = (0, path_1.join)(destinationDirPath, domainName, 'types');
            const domainTypes = (0, fs_extra_1.readdirSync)(typesDirectory).map(fileName => fileName.replace('.ts', ''));
            const schemasForDomain = Object.keys(rawSchemaDefinitions).filter(schema => domainTypes.includes(schema));
            if (schemasForDomain.length > 0) {
                const schemaDefinitionsForDomain = schemasForDomain.reduce((acc, definitionName) => (Object.assign(Object.assign({}, acc), { [definitionName]: rawSchemaDefinitions[definitionName] })), {});
                (0, fs_extra_1.mkdirSync)(domainSchemaDirectory, { recursive: true });
                const indexConfig = writeIndexFile(rawSchemaDefinitions, schemaDefinitionsForDomain, domainSchemaDirectory, jsonSchemaWithFieldsDynamicCalculation, editionsGenerated);
                hasMultilineProducts = !hasMultilineProducts
                    ? indexConfig.isMultiProductSchemas
                    : hasMultilineProducts;
                domainsWithSchemas = [...domainsWithSchemas, domainName];
            }
        });
    }
    return { domainsWithSchemas, hasMultilineProducts };
};
exports.generateSchemaFunctions = generateSchemaFunctions;
const writeIndexFile = (allDefinitions, definitionsForDomain, schemaDirectory, jsonSchemaWithFieldsDynamicCalculation, editionsWithSchemas) => {
    const schemaTemplateIndexPath = (0, path_1.resolve)(__dirname, 'schemasFunctionsIndex-ts.handlebars');
    const schemaTemplateIndex = (0, handlebarsUtil_1.compileTemplateFile)(schemaTemplateIndexPath);
    const indexConfig = (0, exports.generateSchemaIndexConfig)(allDefinitions, definitionsForDomain, jsonSchemaWithFieldsDynamicCalculation, editionsWithSchemas);
    const index = schemaTemplateIndex(indexConfig);
    const schemaIndexPath = (0, path_1.join)(schemaDirectory, `index.ts`);
    (0, fs_extra_1.writeFileSync)(schemaIndexPath, index);
    return indexConfig;
};
const filterProductsWithEditions = (products, editions) => products.filter((product, index) => index === 0 ||
    (editions === null || editions === void 0 ? void 0 : editions.some(edition => edition.product === product)));
const generateSchemaIndexConfig = (allDefinitions, definitionsForDomain, jsonSchemaWithFieldsDynamicCalculation = false, editionsWithSchemas) => {
    const defsConfig = Object.keys(definitionsForDomain).map(schemaName => {
        var _a;
        const products = getProducts(allDefinitions, schemaName);
        const referencesWithRules = referencesWithSchemaRules(allDefinitions, schemaName);
        const baseSchemaHasRules = referencesWithRules.length > 0 ||
            hasSchemaRules(definitionsForDomain[schemaName]);
        const editions = editionsWithSchemas
            ? (0, exports.getEditionsForSchema)(schemaName, editionsWithSchemas, products)
            : undefined;
        const filteredProducts = filterProductsWithEditions(products, editions);
        const editionsHaveRules = editions
            ? doEditionsHaveRules(editions)
            : false;
        const baseEdition = editions ? getBaseEdition(editions) : undefined;
        const coverages = schemaName.endsWith('_Coverages')
            ? getCoverages(schemaName, definitionsForDomain, editionsWithSchemas)
            : undefined;
        const coveragesHaveRules = !!(coverages === null || coverages === void 0 ? void 0 : coverages.some(cov => cov.hasRules));
        const schemaTsType = getSchemaTsType(definitionsForDomain[schemaName], schemaName, jsonSchemaWithFieldsDynamicCalculation);
        const lineName = (_a = definitionsForDomain[schemaName]['x-gw-owningPolicyLine']) === null || _a === void 0 ? void 0 : _a.id;
        const typeName = getTsTypeForSchemaName(schemaName);
        const definitionConfig = Object.assign({ schemaName: (0, schemaUtils_1.sanitizeSchemaName)(schemaName), typeName: (0, schemaUtils_1.sanitizeSchemaName)(typeName), baseSchemaHasRules,
            referencesWithRules,
            editions, isProductSchema: !!lineName, lineName,
            schemaTsType, isAnyRules: baseSchemaHasRules || editionsHaveRules || coveragesHaveRules, editionsHaveRules, baseEdition: baseEdition
                ? {
                    editionName: baseEdition.editionName,
                    hasRules: baseEdition.hasRules,
                }
                : undefined, coverages }, (filteredProducts && filteredProducts.length > 0
            ? { products: filteredProducts }
            : null));
        return definitionConfig;
    });
    const isAnyRules = !!defsConfig.find(schema => schema.isAnyRules);
    const isAnyProductSchemas = !!defsConfig.find(schema => schema.isProductSchema);
    const isMultiProductSchemas = defsConfig.filter(schema => schema.products && schema.products.length > 1).length > 0;
    const uniqueSchemaTypes = [
        ...new Set(defsConfig.map(schema => schema.schemaTsType)),
    ];
    const uniqueTypeNames = [
        ...new Set(defsConfig.map(schema => schema.typeName)),
    ];
    return {
        isAnyRules,
        isAnyProductSchemas,
        isMultiProductSchemas,
        customSchemaTypes: uniqueSchemaTypes,
        typeNames: uniqueTypeNames,
        definitions: defsConfig,
    };
};
exports.generateSchemaIndexConfig = generateSchemaIndexConfig;
const getTsTypeForSchemaName = (schemaName) => {
    if (schemaName.endsWith('_Item')) {
        return 'ScheduledItem';
    }
    // Coverages will be skipped within the template
    if (schemaName.endsWith('_Coverages') || schemaName.endsWith('_Coverage')) {
        return 'Coverage';
    }
    return schemaName;
};
const getCoverages = (schemaName, definitions, editionsWithSchemas) => {
    var _a;
    return Object.keys(((_a = definitions[schemaName]) === null || _a === void 0 ? void 0 : _a.properties) || {}).map(covName => {
        const coverageName = covName;
        const coverageEditions = editionsWithSchemas
            ? (0, exports.getEditionsForSchema)(`${covName}_Coverage`, editionsWithSchemas)
            : undefined;
        const hasRules = (coverageEditions
            ? doEditionsHaveRules(coverageEditions)
            : false) || hasSchemaRules(definitions[schemaName]);
        return {
            coverageName,
            hasRules,
        };
    });
};
const getBaseEdition = (editions) => editions.find(edition => edition.editionName === 'BaseEdition');
const doEditionsHaveRules = (editions) => editions.find(edition => edition.hasRules) !== undefined;
const getEditionsForSchema = (schemaName, editionsWithSchemas, products) => editionsWithSchemas.reduce((acc, editionWithSchemas) => {
    if (Object.keys(editionWithSchemas.schemas).find(editionSchema => editionSchema === schemaName &&
        (!products ||
            products.includes(editionWithSchemas.product)))) {
        acc.push({
            editionName: editionWithSchemas.editionName,
            hasRules: hasSchemaRules(editionWithSchemas.schemas[schemaName]),
            product: editionWithSchemas.product,
        });
    }
    return acc;
}, []);
exports.getEditionsForSchema = getEditionsForSchema;
const hasSchemaRules = (schema) => {
    const schemaString = JSON.stringify(schema);
    return schemaString.includes('x-gw-rules');
};
const referencesWithSchemaRules = (definitions, schemaName) => {
    const refs = (0, schemaUtils_1.getAllSchemaReferences)(schemaName, definitions, undefined);
    const refsWithRules = refs.reduce((acc, ref) => {
        const refDefinition = definitions[ref.name];
        if (hasSchemaRules(refDefinition)) {
            return [...acc, ref.name];
        }
        return acc;
    }, []);
    return refsWithRules;
};
const getSchemaTsType = (schema, schemaName, jsonSchemaWithFieldsDynamicCalculation) => {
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
    if (jsonSchemaWithFieldsDynamicCalculation) {
        if ((0, exports.isJSONSchemaWithFields)(schema)) {
            return 'JSONSchemaWithFields';
        }
    }
    return 'JSONSchemaGW';
};
const isJSONSchemaWithFields = (schema) => {
    if (!schema.properties) {
        return false;
    }
    const hasIncompatibleJsonSchemaProperty = Object.values(schema.properties).find(property => isIncompatibleWithJsonSchemaWithFields(property));
    return !hasIncompatibleJsonSchemaProperty;
};
exports.isJSONSchemaWithFields = isJSONSchemaWithFields;
const isIncompatibleWithJsonSchemaWithFields = (property) => {
    if (!property.title) {
        return true;
    }
    if (property.properties) {
        return true;
    }
    if (property['x-gw-choices']) {
        return false;
    }
    if (property['x-gw-forbidden']) {
        const forbiddenItems = property['x-gw-forbidden'];
        const isStringArray = forbiddenItems.every(item => typeof item === 'string');
        if (isStringArray) {
            return true;
        }
    }
    return (property.$ref !== undefined &&
        ![
            '#/definitions/MonetaryAmount',
            '#/definitions/PhoneNumber',
            '#/definitions/SimpleReference',
        ].includes(property.$ref));
};
const getProducts = (allDefinitions, schemaName) => {
    if (allDefinitions[schemaName] &&
        allDefinitions[schemaName]['x-gw-owningProducts']) {
        const owningProducts = allDefinitions[schemaName] &&
            allDefinitions[schemaName]['x-gw-owningProducts'];
        if ((owningProducts === null || owningProducts === void 0 ? void 0 : owningProducts.length) && owningProducts.length > 0) {
            return owningProducts.map(product => product.id);
        }
    }
    return [];
};
