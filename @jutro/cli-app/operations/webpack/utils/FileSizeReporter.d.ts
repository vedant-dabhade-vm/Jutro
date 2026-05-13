declare function printFileSizesAfterBuild(webpackStats: any, previousSizeMap: any, buildFolder: any, maxBundleGzipSize: any, maxChunkGzipSize: any): void;
declare function measureFileSizesBeforeBuild(buildFolder: string): Promise<unknown>;
export { measureFileSizesBeforeBuild, printFileSizesAfterBuild };
