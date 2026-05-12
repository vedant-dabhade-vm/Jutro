"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateDomainEntitiesSummary = exports.moveFilesToOutput = void 0;
const fs_extra_1 = require("fs-extra");
const path_1 = require("path");
const schemaUtils_1 = require("../sdk/domains/utils/schemaUtils");
const loggingUtil_1 = require("../utils/loggingUtil");
const moveFilesToOutput = (destinationOutputPath, tempWorkspacePath) => {
    (0, loggingUtil_1.logGreen)(`moving files to output folder: ${destinationOutputPath}`);
    (0, fs_extra_1.copySync)(tempWorkspacePath, destinationOutputPath, { overwrite: true });
    (0, loggingUtil_1.logGreen)(`copied generated SDK to final output path`);
};
exports.moveFilesToOutput = moveFilesToOutput;
const generateDomainEntitiesSummary = (report, tempSdkOutputPath, schemas) => {
    if (schemas) {
        const schemaNames = Object.keys((schemas === null || schemas === void 0 ? void 0 : schemas.definitions) || {}).map(schemaName => (0, schemaUtils_1.sanitizeSchemaName)(schemaName));
        const domainEntities = report.map(domain => {
            const typesDirectory = (0, path_1.join)(tempSdkOutputPath, domain.domainName, 'types');
            const domainTypes = (0, fs_extra_1.readdirSync)(typesDirectory).map(fileName => fileName.replace('.ts', ''));
            const schemasForDomain = schemaNames.filter(schemaName => domainTypes.includes(schemaName));
            const typesWithFunctionsForDomain = schemasForDomain.map(schemaName => {
                const availableFunctions = domain.importedTypes
                    .filter(funcDetails => funcDetails.resourceType === schemaName ||
                    funcDetails.responseType === schemaName ||
                    funcDetails.argumentType === schemaName ||
                    funcDetails['x-gw-childResourceType'] ===
                        schemaName ||
                    funcDetails['x-gw-resourceType'] === schemaName)
                    .map(func => func.functionName);
                return {
                    schemaName,
                    availableFunctions,
                    hasType: domainTypes.includes(schemaName),
                    schemaFunctionName: `get${schemaName}Schema`,
                };
            });
            return {
                domain: domain.domainName,
                entities: typesWithFunctionsForDomain,
            };
        });
        return domainEntities;
    }
    return undefined;
};
exports.generateDomainEntitiesSummary = generateDomainEntitiesSummary;
