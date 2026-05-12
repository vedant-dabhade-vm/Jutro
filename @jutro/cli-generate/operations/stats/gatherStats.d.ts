import { StatsPromptReturnType } from '@jutro/types-cli';
declare const startJutroStatsCollection: (config: StatsPromptReturnType, moduleWiseApplicationDirectories: Record<string, Array<string>>) => Promise<void>;
export default startJutroStatsCollection;
