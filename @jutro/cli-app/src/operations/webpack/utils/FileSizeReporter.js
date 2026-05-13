"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.measureFileSizesBeforeBuild = measureFileSizesBeforeBuild;
exports.printFileSizesAfterBuild = printFileSizesAfterBuild;
require("core-js/modules/es.string.replace.js");
var _chalk = _interopRequireDefault(require("chalk"));
var _filesize = require("filesize");
var _fs = require("fs");
var _gzipSize = require("gzip-size");
var _path = _interopRequireDefault(require("path"));
var _recursiveReaddir = _interopRequireDefault(require("recursive-readdir"));
var _stripAnsi = _interopRequireDefault(require("strip-ansi"));
function canReadAsset(asset) {
  return /\.(js|css)$/.test(asset) && !/service-worker\.js/.test(asset) && !/precache-manifest\.[0-9a-f]+\.js/.test(asset);
}
function printFileSizesAfterBuild(webpackStats, previousSizeMap, buildFolder, maxBundleGzipSize, maxChunkGzipSize) {
  const root = previousSizeMap.root;
  const sizes = previousSizeMap.sizes;
  const assets = (webpackStats.stats || [webpackStats]).map(stats => stats.toJson({
    all: false,
    assets: true
  }).assets.filter(asset => canReadAsset(asset.name)).map(asset => {
    const fileContents = (0, _fs.readFileSync)(_path.default.join(root, asset.name));
    const size = (0, _gzipSize.gzipSizeSync)(fileContents);
    const previousSize = sizes[removeFileNameHash(root, asset.name)];
    const difference = getDifferenceLabel(size, previousSize);
    return {
      folder: _path.default.join(_path.default.basename(buildFolder), _path.default.dirname(asset.name)),
      name: _path.default.basename(asset.name),
      size,
      sizeLabel: (0, _filesize.filesize)(size) + (difference ? " (".concat(difference, ")") : '')
    };
  })).reduce((single, all) => all.concat(single), []);
  assets.sort((a, b) => b.size - a.size);
  const longestSizeLabelLength = Math.max.apply(null, assets.map(a => (0, _stripAnsi.default)(a.sizeLabel).length));
  let suggestBundleSplitting = false;
  assets.forEach(asset => {
    let sizeLabel = asset.sizeLabel;
    const sizeLength = (0, _stripAnsi.default)(sizeLabel).length;
    if (sizeLength < longestSizeLabelLength) {
      const rightPadding = ' '.repeat(longestSizeLabelLength - sizeLength);
      sizeLabel += rightPadding;
    }
    const isMainBundle = asset.name.indexOf('main.') === 0;
    const maxRecommendedSize = isMainBundle ? maxBundleGzipSize : maxChunkGzipSize;
    const isLarge = maxRecommendedSize && asset.size > maxRecommendedSize;
    if (isLarge && _path.default.extname(asset.name) === '.js') {
      suggestBundleSplitting = true;
    }
    console.log("  ".concat(isLarge ? _chalk.default.yellow(sizeLabel) : sizeLabel, "  ").concat(_chalk.default.dim(asset.folder + _path.default.sep)).concat(_chalk.default.cyan(asset.name)));
  });
  if (suggestBundleSplitting) {
    console.log();
    console.log(_chalk.default.yellow('The bundle size is significantly larger than recommended.'));
    console.log(_chalk.default.yellow('Consider reducing it with code splitting: https://goo.gl/9VhYWB'));
    console.log(_chalk.default.yellow('You can also analyze the project dependencies: https://goo.gl/LeUzfb'));
  }
}
function removeFileNameHash(buildFolder, fileName) {
  return fileName.replace(buildFolder, '').replace(/\\/g, '/').replace(/\/?(.*)(\.[0-9a-f]+)(\.chunk)?(\.js|\.css)/, (match, p1, p2, p3, p4) => p1 + p4);
}
function getDifferenceLabel(currentSize, previousSize) {
  const FIFTY_KILOBYTES = 1024 * 50;
  const difference = currentSize - previousSize;
  const fileSize = !Number.isNaN(difference) ? (0, _filesize.filesize)(difference) : 0;
  if (difference >= FIFTY_KILOBYTES) {
    return _chalk.default.red("+".concat(fileSize));
  } else if (difference < FIFTY_KILOBYTES && difference > 0) {
    return _chalk.default.yellow("+".concat(fileSize));
  } else if (difference < 0) {
    return _chalk.default.green(fileSize);
  } else {
    return '';
  }
}
function measureFileSizesBeforeBuild(buildFolder) {
  return new Promise(resolve => {
    (0, _recursiveReaddir.default)(buildFolder, (err, fileNames) => {
      let sizes;
      if (!err && fileNames) {
        sizes = fileNames.filter(canReadAsset).reduce((memo, fileName) => {
          const contents = (0, _fs.readFileSync)(fileName);
          const key = removeFileNameHash(buildFolder, fileName);
          memo[key] = (0, _gzipSize.gzipSizeSync)(contents);
          return memo;
        }, {});
      }
      resolve({
        root: buildFolder,
        sizes: sizes || {}
      });
    });
  });
}