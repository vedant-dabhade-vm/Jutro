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
exports.generateDigitalSdkUtils = void 0;
const fs_extra_1 = require("fs-extra");
const path_1 = require("path");
const ts_morph_1 = require("ts-morph");
const ts_node_1 = require("ts-node");
const entityUtilsGenerator_1 = require("./entityUtilsGenerator");
const jobLinesUtilsGenerator_1 = require("./jobLinesUtilsGenerator");
const utilsRootIndexGenerator_1 = require("./utilsRootIndexGenerator");
(0, ts_node_1.register)({
    transpileOnly: true,
    compilerOptions: {
        module: 'CommonJS',
        moduleResolution: 'node',
        esModuleInterop: true,
        allowSyntheticDefaultImports: true,
    },
    experimentalSpecifierResolution: 'node',
    esm: true,
});
const generateDigitalSdkUtils = ({ outputPath, digitalSdkPath, configForUtils, }) => __awaiter(void 0, void 0, void 0, function* () {
    const sdkTsMorphProject = new ts_morph_1.Project();
    sdkTsMorphProject.addSourceFilesAtPaths(`${digitalSdkPath}/**/*.ts`);
    if ((0, fs_extra_1.existsSync)(outputPath)) {
        (0, fs_extra_1.rmSync)(outputPath, { recursive: true });
    }
    (0, fs_extra_1.mkdirSync)(outputPath, { recursive: true });
    (0, utilsRootIndexGenerator_1.generateUtilsRootIndex)({ outputPath });
    const domains = getDomainsAndEntities(sdkTsMorphProject);
    domains.forEach(({ domainName, domainEntities, domainUsesJobLines }) => {
        const domainOutputPath = (0, path_1.join)(outputPath, domainName);
        (0, fs_extra_1.mkdirSync)(domainOutputPath, { recursive: true });
        if (domainUsesJobLines) {
            const jobLinesUtilsOutputPath = (0, path_1.join)(domainOutputPath, 'JobLines');
            (0, fs_extra_1.mkdirSync)(jobLinesUtilsOutputPath, { recursive: true });
            (0, jobLinesUtilsGenerator_1.generateUtilsForJobLines)({
                jobLinesUtilsOutputPath,
                digitalSdkPath,
            });
        }
        domainEntities.forEach(({ entityName, entityUsesJobLines }) => {
            var _a, _b, _c;
            const entityOutputPath = (0, path_1.join)(domainOutputPath, entityName);
            (0, fs_extra_1.mkdirSync)(entityOutputPath, { recursive: true });
            (0, entityUtilsGenerator_1.generateUtilsForEntity)({
                domainName,
                entityName,
                entityOutputPath,
                digitalSdkPath,
                sdkTsMorphProject,
                entityUsesJobLinesState: entityUsesJobLines,
                dangerouslyForceEntityFieldGeneration: (_c = (_b = (_a = configForUtils === null || configForUtils === void 0 ? void 0 : configForUtils.dangerouslyForceEntityFieldGeneration) === null || _a === void 0 ? void 0 : _a[domainName]) === null || _b === void 0 ? void 0 : _b.includes(entityName)) !== null && _c !== void 0 ? _c : false,
            });
        });
    });
});
exports.generateDigitalSdkUtils = generateDigitalSdkUtils;
const getDomainsAndEntities = (sdkTsMorphProject) => {
    const rootDirectory = sdkTsMorphProject.getRootDirectories()[0];
    const rootSubdirectories = rootDirectory.getDirectories();
    const domainDirectories = rootSubdirectories.filter(directory => directory.getBaseName() !== 'schema');
    const domains = domainDirectories.map(domainDirectory => {
        const jobLinesFile = getJobLinesFile(rootDirectory, domainDirectory);
        return {
            domainName: domainDirectory.getBaseName(),
            domainEntities: getEntitiesForDomain(domainDirectory, jobLinesFile),
            domainUsesJobLines: jobLinesFile !== undefined,
        };
    });
    const domainsAndEntities = domains.filter(domain => domain.domainEntities.length > 0);
    return domainsAndEntities;
};
const getEntitiesForDomain = (domainDirectory, jobLinesFile) => {
    const domainSubdirectories = domainDirectory.getDirectories();
    const entityDirectories = domainSubdirectories
        .filter(subdirectory => !['api', 'types'].includes(subdirectory.getBaseName()))
        .filter(hasDirectoryTypeAndSchemaFunction);
    const typesUsedInJobLines = getTypesUsedInJobLines(jobLinesFile);
    return entityDirectories.map(entityDirectory => {
        const entityName = entityDirectory.getBaseName();
        return {
            entityName,
            entityUsesJobLines: typesUsedInJobLines.includes(entityName) ||
                entityName.endsWith('_Coverages') ||
                entityName.endsWith('_Coverage') ||
                entityName.endsWith('_Item'),
        };
    });
};
const hasDirectoryTypeAndSchemaFunction = (domainSubdirectory) => {
    const typeExportName = domainSubdirectory.getBaseName();
    const schemaFunctionExportName = `get${typeExportName}Schema`;
    const sourceFile = domainSubdirectory.getSourceFileOrThrow('index.ts');
    const exportedDeclarations = sourceFile.getExportedDeclarations();
    const hasTypeExport = exportedDeclarations.has(typeExportName);
    const hasSchemaFunctionExport = exportedDeclarations.has(schemaFunctionExportName);
    return hasTypeExport && hasSchemaFunctionExport;
};
const getJobLinesFile = (rootDirectory, domainDirectory) => {
    if (domainDirectory.getBaseName() !== 'job' &&
        domainDirectory.getBaseName() !== 'policy') {
        return undefined;
    }
    return rootDirectory.getSourceFile('JobLines.ts');
};
const getTypesUsedInJobLines = (jobLinesFile) => {
    if (!jobLinesFile) {
        return [];
    }
    const importDeclarations = jobLinesFile.getImportDeclarations();
    const types = [];
    importDeclarations.forEach(importDecl => {
        const namedImports = importDecl.getNamedImports();
        namedImports.forEach(namedImport => {
            types.push(namedImport.getName());
        });
    });
    return types;
};
