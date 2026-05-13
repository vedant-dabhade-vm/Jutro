"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.includeDependencies = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
var _isEmpty = _interopRequireDefault(require("lodash/isEmpty"));
var _path = _interopRequireDefault(require("path"));
var _process = _interopRequireDefault(require("process"));
var _cliCommon = require("@jutro/cli-common");
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
const includeDependencies = async type => {
  const requiredDependencies = await Promise.resolve("".concat(_path.default.join('@jutro', 'cli-generate', 'assets', 'templates', 'components', type, 'requiredDependencies'))).then(s => _interopRequireWildcard(require(s)));
  const dependenciesKeys = Object.keys(requiredDependencies);
  const updatedDependencies = dependenciesKeys.reduce((acc, key) => {
    const missingDependencies = (0, _cliCommon.checkDependencies)(_path.default.join(_process.default.cwd(), 'package.json'), key, requiredDependencies[key]);
    return {
      ...acc,
      ...(!(0, _isEmpty.default)(missingDependencies) ? {
        [key]: missingDependencies
      } : {})
    };
  }, {});
  if (!(0, _isEmpty.default)(updatedDependencies)) {
    (0, _cliCommon.applyPackageMigrations)(true)([{
      applyTo: 'app|module',
      description: 'Applying missing dependencies',
      action: {
        include: {
          ...updatedDependencies
        }
      }
    }]);
    (0, _cliCommon.logRaw)('');
    (0, _cliCommon.logRedAnnouncement)("New dependencies were included in the project due to the addition of the ".concat(type, ". Please install them with npm!"));
  }
};
exports.includeDependencies = includeDependencies;