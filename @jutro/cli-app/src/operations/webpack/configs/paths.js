"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _fs = require("fs");
var _path = require("path");
var _getPublicUrlOrPath = _interopRequireDefault(require("react-dev-utils/getPublicUrlOrPath"));
var _cliCommon = require("@jutro/cli-common");
var _env = require("../../../utils/env");
var _createPaths = require("../../createPaths");
const create = function () {
  let additionalPaths = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  const isDevEnv = process.env.NODE_ENV === _env.DEVELOPMENT_ENV;
  const appDirectory = (0, _fs.realpathSync)(process.cwd());
  const resolveApp = relativePath => (0, _path.resolve)(appDirectory, relativePath);
  const _require = require(resolveApp('package.json')),
    homepage = _require.homepage;
  if (homepage && isDevEnv) {
    (0, _cliCommon.logWarn)("package.json has '\"homepage\": \"".concat(homepage, "\"' prop which is used as fallback for PUBLIC_URL env variable. This behaviour will be removed in next major release. Please migrate to 'PUBLIC_URL=").concat(homepage, "' variable in .env files if it's applicable."));
  }
  const publicUrlOrPath = (0, _getPublicUrlOrPath.default)(isDevEnv, homepage, process.env.PUBLIC_URL);
  const basePaths = (0, _createPaths.createPaths)('', {
    ...additionalPaths,
    publicUrlOrPath
  });
  return basePaths;
};
var _default = exports.default = create;