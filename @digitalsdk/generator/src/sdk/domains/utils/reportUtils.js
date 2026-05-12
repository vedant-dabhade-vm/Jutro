"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateUniqueImportedTypeArray = exports.filterCompositeAndBatchFromReport = exports.generateUniqueImportedTypeArrayForReport = void 0;
const generateUniqueImportedTypeArrayForReport = (report, includedProps = [
    'argumentType',
    'optionType',
    'responseType',
    'resourceType',
    'includedType',
]) => {
    const allImports = report.reduce((allTypesToImport, sourceInfo) => [
        ...allTypesToImport,
        ...(0, exports.generateUniqueImportedTypeArray)(sourceInfo.importedTypes, includedProps),
    ], []);
    return [...new Set(allImports)];
};
exports.generateUniqueImportedTypeArrayForReport = generateUniqueImportedTypeArrayForReport;
/**
 * Filters composite and batch requests from reports
 *
 * @param {report} report providing information for schema name and imported types
 * @returns {GenerationReport} returns a report without composite and batch
 */
const filterCompositeAndBatchFromReport = (report) => report.reduce((nonCompositeRequestReport, currentReport) => currentReport.domainName === 'composite'
    ? nonCompositeRequestReport
    : [
        ...nonCompositeRequestReport,
        Object.assign(Object.assign({}, currentReport), { importedTypes: filterBatchRequestsFromReport(currentReport) }),
    ], []);
exports.filterCompositeAndBatchFromReport = filterCompositeAndBatchFromReport;
/**
 * Filters batch request types from reports
 *
 * @param {currentReport} currentReport providing information for schema name and imported types
 * @returns {ImportedType[]} returns an array of report types than can be generated excluding batch requests
 */
const filterBatchRequestsFromReport = (currentReport) => currentReport.importedTypes.reduce((supportedImportedTypes, currentImportedType) => !currentImportedType.functionName.includes('batchRequest')
    ? [...supportedImportedTypes, currentImportedType]
    : supportedImportedTypes, []);
const generateUniqueImportedTypeArray = (typesToImport, includedProps = [
    'argumentType',
    'optionType',
    'responseType',
    'resourceType',
    'includedType',
]) => {
    const allTypesToImport = typesToImport.reduce((allTypes, typeToImport) => [
        ...allTypes,
        ...(includedProps.includes('argumentType') &&
            typeToImport.argumentType
            ? [typeToImport.argumentType]
            : []),
        ...(includedProps.includes('optionType') && typeToImport.optionType
            ? [typeToImport.optionType]
            : []),
        ...(includedProps.includes('responseType') &&
            typeToImport.responseType
            ? [typeToImport.responseType]
            : []),
        ...(includedProps.includes('resourceType') &&
            typeToImport.resourceType
            ? [typeToImport.resourceType]
            : []),
        ...(includedProps.includes('includedType') &&
            typeToImport.includedType
            ? [typeToImport.includedType]
            : []),
    ], []);
    return [...new Set(allTypesToImport)];
};
exports.generateUniqueImportedTypeArray = generateUniqueImportedTypeArray;
