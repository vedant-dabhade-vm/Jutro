import { JSONSchemaGW } from '@digitalsdk/internal';
import { GenerationReport } from '../types';
import type { DomainEntities } from '../types';
declare const moveFilesToOutput: (destinationOutputPath: string, tempWorkspacePath: string) => void;
declare const generateDomainEntitiesSummary: (report: GenerationReport, tempSdkOutputPath: string, schemas?: JSONSchemaGW) => DomainEntities[] | undefined;
export { moveFilesToOutput, generateDomainEntitiesSummary };
