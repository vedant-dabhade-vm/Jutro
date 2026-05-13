"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateJobLinesSummary = void 0;
const schemaUtils_1 = require("../domains/utils/schemaUtils");
const generateCoveragesSummary = (coveragesRef, definitions) => {
    var _a;
    const coveragesName = coveragesRef.replace('#/definitions/', '');
    const schemaForCoverageGroup = definitions === null || definitions === void 0 ? void 0 : definitions[coveragesName];
    const coverages = Object.keys((_a = schemaForCoverageGroup.properties) !== null && _a !== void 0 ? _a : {}).reduce((acc, coverageName) => {
        var _a;
        const coverageSchemaName = `${coverageName}_Coverage`;
        const coverageSchema = definitions === null || definitions === void 0 ? void 0 : definitions[coverageSchemaName];
        const scheduledItemsRef = (_a = coverageSchema['x-gw-scheduledItems']) === null || _a === void 0 ? void 0 : _a.$ref;
        const scheduledItems = generateScheduledItemsSummary(scheduledItemsRef);
        return Object.assign(Object.assign({}, acc), { [(0, schemaUtils_1.sanitizeSchemaName)(coverageName)]: Object.assign({ schemaName: coverageSchemaName }, (scheduledItems
                ? { 'scheduled-items': scheduledItems }
                : null)) });
    }, {});
    return coverages;
};
const generateScheduledItemsSummary = (scheduledItemsRef) => {
    if (scheduledItemsRef) {
        const scheduledItemsName = scheduledItemsRef.replace('#/definitions/', '');
        return {
            schemaName: scheduledItemsName,
        };
    }
    return undefined;
};
const generateRiskSummary = (riskId, definitions, editions) => {
    var _a, _b, _c;
    const schemaForRisk = definitions === null || definitions === void 0 ? void 0 : definitions[riskId];
    const coveragesRef = (_a = schemaForRisk['x-gw-coverages']) === null || _a === void 0 ? void 0 : _a.$ref;
    const coverages = coveragesRef
        ? generateCoveragesSummary(coveragesRef, definitions)
        : undefined;
    const childRisks = (_c = (_b = schemaForRisk['x-gw-children']) === null || _b === void 0 ? void 0 : _b.filter(child => !child.childType)) !== null && _c !== void 0 ? _c : [];
    const risks = childRisks.reduce((acc, risk) => {
        var _a, _b;
        return (Object.assign(Object.assign({}, acc), { [(_a = risk.urlPart) !== null && _a !== void 0 ? _a : '']: generateRiskSummary((_b = risk.id) !== null && _b !== void 0 ? _b : '', definitions) }));
    }, {});
    return Object.assign(Object.assign(Object.assign({ schemaName: (0, schemaUtils_1.sanitizeSchemaName)(riskId) }, (editions ? { editions } : null)), (coverages ? { coverages } : null)), (Object.keys(risks).length > 0 ? { risks } : null));
};
const generateJobLinesSummary = (definitions, editions) => {
    const lines = Object.values(definitions !== null && definitions !== void 0 ? definitions : {}).reduce((acc, schemaDefinition) => {
        var _a, _b;
        if ((_a = schemaDefinition === null || schemaDefinition === void 0 ? void 0 : schemaDefinition['x-gw-owningPolicyLine']) === null || _a === void 0 ? void 0 : _a.id) {
            return Array.from(new Set([
                ...acc,
                ((_b = schemaDefinition === null || schemaDefinition === void 0 ? void 0 : schemaDefinition['x-gw-owningPolicyLine']) === null || _b === void 0 ? void 0 : _b.id) || '',
            ]));
        }
        return acc;
    }, []);
    const result = {
        lines: lines.reduce((acc, lineName) => (Object.assign(Object.assign({}, acc), { [(0, schemaUtils_1.sanitizeSchemaName)(lineName)]: generateRiskSummary(lineName, definitions, getEditionsForLine(definitions[lineName], editions)) })), {}),
    };
    return result;
};
exports.generateJobLinesSummary = generateJobLinesSummary;
const getEditionsForLine = (line, editions) => {
    const productNames = line['x-gw-owningProducts']
        ? line['x-gw-owningProducts'].map(product => product.id)
        : undefined;
    if (editions && productNames) {
        const lineEditions = editions.filter(edition => productNames.includes(edition.product));
        return lineEditions.length > 0
            ? lineEditions.map(edition => edition.editionName)
            : undefined;
    }
    return undefined;
};
