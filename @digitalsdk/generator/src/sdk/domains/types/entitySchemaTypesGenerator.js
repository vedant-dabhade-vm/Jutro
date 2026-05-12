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
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateEntitySchemaTypes = void 0;
// This generator is based on the openapi 3 Spec: https://swagger.io/specification/
const fs_1 = require("fs");
const path_1 = __importStar(require("path"));
const loggingUtil_1 = require("../../../utils/loggingUtil");
const preGenerateUtil_1 = require("../../../utils/preGenerateUtil");
const schemaUtils_1 = require("../utils/schemaUtils");
const typesUtil_1 = require("./typesUtil");
const generateEntitySchemaTypes = ({ sdkName, target, outputPath, schemas, }) => {
    var _a;
    (0, loggingUtil_1.log)('Generating Entity Schema Types');
    const startTime = new Date().getTime();
    const absoluteOutputPath = path_1.default.resolve(outputPath);
    if (schemas) {
        Object.entries((_a = schemas.definitions) !== null && _a !== void 0 ? _a : {}).forEach(([schemaName, schema]) => {
            const uriDomain = getDomainNameFromElementUri(schema['x-gw-canonicalElementUri']);
            const uriDomains = uriDomain ? [uriDomain] : [];
            const domainNames = target === 'PC' && (0, schemaUtils_1.isCoverageRelatedSchema)(schemaName)
                ? ['policy', 'job']
                : uriDomains;
            domainNames.forEach(domainName => {
                if ((0, preGenerateUtil_1.getSupportedDomains)(target).includes(domainName)) {
                    const typesDir = (0, path_1.join)(path_1.default
                        .join(absoluteOutputPath, 'temp', sdkName, domainName, 'types')
                        .replaceAll('\\', '\\\\'));
                    (0, fs_1.mkdirSync)(typesDir, { recursive: true });
                    (0, typesUtil_1.generateTypescriptInterfaceFileForSchema)({
                        schemaName,
                        schema: schema,
                        otherSchemas: schemas.definitions,
                        destinationDirPath: (0, path_1.join)(path_1.default
                            .join(absoluteOutputPath, 'temp', sdkName, domainName, 'types')
                            .replaceAll('\\', '\\\\')),
                    });
                }
            });
        });
    }
    const elapsed = new Date().getTime() - startTime;
    (0, loggingUtil_1.log)(`Entity schema type generation completed in: ${elapsed / 1000}s`);
    (0, loggingUtil_1.logGreen)('Entity schema types successfully generated');
};
exports.generateEntitySchemaTypes = generateEntitySchemaTypes;
const getDomainNameFromElementUri = (elementUri) => { var _a; return (_a = elementUri === null || elementUri === void 0 ? void 0 : elementUri.split('/')) === null || _a === void 0 ? void 0 : _a[1]; };
