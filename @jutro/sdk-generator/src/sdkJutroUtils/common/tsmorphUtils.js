"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTypeFromSymbol = exports.getPropertyTypeFromObjectType = exports.getFirstParameterTypeFromFunctionType = exports.getReturnTypeFromFunctionType = exports.getNamedExportType = void 0;
const getNamedExportType = ({ project, filePath, exportName, }) => {
    const exportSymbol = project
        .getRootDirectories()[0]
        .getSourceFileOrThrow(filePath)
        .getExportSymbols()
        .find(symbol => symbol.getName() === exportName);
    return exportSymbol.getDeclarations()[0].getType();
};
exports.getNamedExportType = getNamedExportType;
const getReturnTypeFromFunctionType = ({ functionType, }) => functionType.getCallSignatures()[0].getReturnType();
exports.getReturnTypeFromFunctionType = getReturnTypeFromFunctionType;
const getFirstParameterTypeFromFunctionType = ({ functionType, }) => functionType
    .getCallSignatures()[0]
    .getParameters()[0]
    .getDeclarations()[0]
    .getType();
exports.getFirstParameterTypeFromFunctionType = getFirstParameterTypeFromFunctionType;
const getPropertyTypeFromObjectType = ({ objectType, propertyName, }) => { var _a; return (_a = objectType.getProperty(propertyName)) === null || _a === void 0 ? void 0 : _a.getDeclarations()[0].getType(); };
exports.getPropertyTypeFromObjectType = getPropertyTypeFromObjectType;
const getTypeFromSymbol = ({ objectType, }) => objectType.getDeclarations()[0].getType();
exports.getTypeFromSymbol = getTypeFromSymbol;
