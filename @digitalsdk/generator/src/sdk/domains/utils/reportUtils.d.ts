import { GenerationReport, ImportedType } from '../../../types';
export declare const generateUniqueImportedTypeArrayForReport: (report: GenerationReport, includedProps?: string[]) => string[];
/**
 * Filters composite and batch requests from reports
 *
 * @param {report} report providing information for schema name and imported types
 * @returns {GenerationReport} returns a report without composite and batch
 */
export declare const filterCompositeAndBatchFromReport: (report: GenerationReport) => GenerationReport;
export declare const generateUniqueImportedTypeArray: (typesToImport: ImportedType[], includedProps?: string[]) => string[];
