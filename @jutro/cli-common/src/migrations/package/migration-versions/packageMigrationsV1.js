"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.applyPackageMigrationAction = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
var _flow = _interopRequireDefault(require("lodash/flow"));
var _forEach = _interopRequireDefault(require("lodash/forEach"));
var _isEmpty = _interopRequireDefault(require("lodash/isEmpty"));
var _keys = _interopRequireDefault(require("lodash/keys"));
var _merge = _interopRequireDefault(require("lodash/merge"));
var _omit = _interopRequireDefault(require("lodash/omit"));
var _cliCommon = require("@jutro/cli-common");
var _versionRange = require("./versionRange");
const applyOperations = (source, operations, operator) => {
  if (!(0, _isEmpty.default)(operations)) {
    return operator(source, operations);
  }
  return source;
};
const applyRemovals = action => source => applyOperations(source, action.remove || {}, (packageBeingMigrated, affectedItems) => {
  const nestedRemoval = (objBeingMigrated, nestedAffectedItem, property) => {
    if (typeof nestedAffectedItem === 'object' && nestedAffectedItem !== null && !Array.isArray(nestedAffectedItem)) {
      for (const key of Object.keys(nestedAffectedItem)) {
        if (key in objBeingMigrated) {
          objBeingMigrated[key] = nestedRemoval(objBeingMigrated[key], nestedAffectedItem[key], key);
        }
      }
    } else {
      (0, _forEach.default)(nestedAffectedItem, itemToRemove => {
        if (itemToRemove in objBeingMigrated) {
          (0, _cliCommon.logYellow)("Removing ".concat(itemToRemove, " from ").concat(property || 'package.json'));
        }
      });
      return (0, _omit.default)(objBeingMigrated, nestedAffectedItem);
    }
    return objBeingMigrated;
  };
  return nestedRemoval(packageBeingMigrated, affectedItems);
});
const applyInclusions = action => source => applyOperations(source, action.include || {}, (packageBeingMigrated, affectedItems) => {
  const printMessage = function (obj) {
    let parentPath = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : [];
    (0, _forEach.default)((0, _keys.default)(obj), key => {
      const currentPath = [...parentPath, key];
      if (typeof obj[key] === 'object') {
        printMessage(obj[key], currentPath);
      } else {
        (0, _cliCommon.logYellow)("Including ".concat(currentPath[currentPath.length - 1], " at ").concat(currentPath.length === 1 ? 'package.json' : currentPath[currentPath.length - 2]));
      }
    });
  };
  printMessage(affectedItems);
  return (0, _merge.default)(packageBeingMigrated, affectedItems);
});
const applyUpdates = (action, strictVersion) => source => applyOperations(source, action.update || {}, (packageBeingMigrated, affectedItems) => {
  const nestedUpdate = (objBeingMigrated, nestedAffectedItem, property) => {
    if (typeof nestedAffectedItem === 'object' && nestedAffectedItem !== null) {
      for (const key of Object.keys(nestedAffectedItem)) {
        if (key.includes('*')) {
          const wildcardPackage = key.split('/')[0];
          const wildcardValue = nestedAffectedItem[key];
          Object.keys(objBeingMigrated).forEach(objKey => {
            if (objKey.startsWith("".concat(wildcardPackage, "/"))) {
              objBeingMigrated[objKey] = wildcardValue;
            }
          });
        } else if (key in objBeingMigrated) {
          if (typeof objBeingMigrated[key] === 'object' && typeof nestedAffectedItem[key] === 'object') {
            objBeingMigrated[key] = nestedUpdate(objBeingMigrated[key], nestedAffectedItem[key], key);
          } else {
            (0, _cliCommon.logYellow)("Updating ".concat(key, " at ").concat(property || 'package.json'));
            if (!strictVersion) {
              const packagesToBeMigrated = objBeingMigrated[key];
              const versionRangePrefix = (0, _versionRange.getPrefixVersionRange)(packagesToBeMigrated);
              if (versionRangePrefix) {
                objBeingMigrated[key] = "".concat(versionRangePrefix).concat(nestedAffectedItem[key]);
              } else {
                objBeingMigrated[key] = nestedAffectedItem[key];
              }
            } else {
              objBeingMigrated[key] = nestedAffectedItem[key];
            }
          }
        }
      }
    }
    return objBeingMigrated;
  };
  return nestedUpdate(packageBeingMigrated, affectedItems);
});
const applyRenames = (action, strictVersion) => source => applyOperations(source, action.rename || {}, (packageBeingMigrated, affectedItems) => {
  const nestedRename = (objBeingMigrated, nestedAffectedItem, property) => {
    if (typeof nestedAffectedItem === 'object' && nestedAffectedItem !== null) {
      for (const key of Object.keys(nestedAffectedItem)) {
        if (key in objBeingMigrated) {
          if (typeof objBeingMigrated[key] === 'object' && typeof nestedAffectedItem[key] === 'object') {
            objBeingMigrated[key] = nestedRename(objBeingMigrated[key], nestedAffectedItem[key], key);
          } else if (property && ['dependencies', 'peerDependencies', 'devDependencies'].includes(property)) {
            const packageDataToRename = nestedAffectedItem[key];
            if (typeof packageDataToRename !== 'object') {
              (0, _cliCommon.logYellow)("Rename ".concat(key, " to ").concat(packageDataToRename, " at ").concat(property || 'package.json'));
              objBeingMigrated[packageDataToRename] = objBeingMigrated[key];
              delete objBeingMigrated[key];
            } else {
              const renamedPackage = Object.keys(packageDataToRename)[0];
              (0, _cliCommon.logYellow)("Rename ".concat(key, " to ").concat(renamedPackage, " at ").concat(property || 'package.json'));
              const renamedPackageVersion = packageDataToRename[renamedPackage];
              if (!strictVersion) {
                const packagesToBeMigrated = objBeingMigrated[key];
                const versionRangePrefix = (0, _versionRange.getPrefixVersionRange)(packagesToBeMigrated);
                if (versionRangePrefix) {
                  objBeingMigrated[renamedPackage] = "".concat(versionRangePrefix).concat(renamedPackageVersion);
                } else {
                  objBeingMigrated[renamedPackage] = renamedPackageVersion;
                }
                delete objBeingMigrated[key];
              } else {
                objBeingMigrated[renamedPackage] = packageDataToRename[renamedPackage];
                delete objBeingMigrated[key];
              }
            }
          } else {
            const newKey = nestedAffectedItem[key];
            (0, _cliCommon.logYellow)("Rename ".concat(key, " to ").concat(newKey, " at ").concat(property || 'package.json'));
            objBeingMigrated[newKey] = objBeingMigrated[key];
            delete objBeingMigrated[key];
          }
        }
      }
    }
    return objBeingMigrated;
  };
  return nestedRename(packageBeingMigrated, affectedItems);
});
const applyPackageMigrationAction = (action, packageSource, strictVersion) => (0, _flow.default)(applyRemovals(action), applyInclusions(action), applyUpdates(action, strictVersion), applyRenames(action, strictVersion))(packageSource);
exports.applyPackageMigrationAction = applyPackageMigrationAction;