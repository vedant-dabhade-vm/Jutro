"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.applyPackageMigrationAction = void 0;
var _slicedToArray2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/slicedToArray"));
var _flow = _interopRequireDefault(require("lodash/flow"));
var _forEach = _interopRequireDefault(require("lodash/forEach"));
var _intersection = _interopRequireDefault(require("lodash/intersection"));
var _keys = _interopRequireDefault(require("lodash/keys"));
var _merge = _interopRequireDefault(require("lodash/merge"));
var _omit = _interopRequireDefault(require("lodash/omit"));
var _pick = _interopRequireDefault(require("lodash/pick"));
var _cliCommon = require("@jutro/cli-common");
var _versionRange = require("./versionRange");
const applyOperations = (source, operations, operator) => {
  const propertiesToAffect = (0, _keys.default)(operations);
  return propertiesToAffect.reduce((packageBeingMigrated, propertyToApplyChange) => {
    const affectedItems = operations[propertyToApplyChange];
    packageBeingMigrated[propertyToApplyChange] = operator(packageBeingMigrated, propertyToApplyChange, affectedItems);
    return packageBeingMigrated;
  }, source);
};
const applyRemovals = action => source => applyOperations(source, action.remove || {}, (packageBeingMigrated, propertyToApplyChange, itemsToRemove) => {
  (0, _forEach.default)(itemsToRemove, itemToRemove => {
    (0, _cliCommon.logYellow)("Removing ".concat(itemToRemove, " from ").concat(propertyToApplyChange));
  });
  return (0, _omit.default)(packageBeingMigrated[propertyToApplyChange], itemsToRemove);
});
const applyInclusions = action => source => applyOperations(source, action.include || {}, (packageBeingMigrated, propertyToApplyChange, itemsToInclude) => {
  (0, _forEach.default)((0, _keys.default)(itemsToInclude), includedItem => {
    (0, _cliCommon.logYellow)("Including ".concat(includedItem, " at ").concat(propertyToApplyChange));
  });
  return (0, _merge.default)(packageBeingMigrated[propertyToApplyChange], itemsToInclude);
});
const applyUpdates = (action, strictVersion) => source => applyOperations(source, action.update || {}, (packageBeingMigrated, propertyToApplyChange, itemsToUpdate) => {
  let allItemsToUpdate = itemsToUpdate;
  const wildcardUpdates = (Array.isArray(itemsToUpdate) ? itemsToUpdate : (0, _keys.default)(itemsToUpdate)).filter(item => item.includes('*'));
  wildcardUpdates.forEach(wildcard => {
    const wildcardPackage = wildcard.split('/')[0];
    const wildcardVersion = !Array.isArray(itemsToUpdate) ? itemsToUpdate[wildcard] : '';
    const allPackages = (0, _keys.default)(packageBeingMigrated[propertyToApplyChange]).filter(item => wildcardPackage && item.startsWith("".concat(wildcardPackage, "/")));
    allPackages.forEach(packageToUpdate => {
      allItemsToUpdate = {
        ...{
          [packageToUpdate]: wildcardVersion
        },
        ...allItemsToUpdate
      };
    });
  });
  const applicableUpdates = (0, _intersection.default)((0, _keys.default)(packageBeingMigrated[propertyToApplyChange]), (0, _keys.default)(allItemsToUpdate));
  (0, _forEach.default)(applicableUpdates, updatedItem => {
    (0, _cliCommon.logYellow)("Updating ".concat(updatedItem, " at ").concat(propertyToApplyChange));
  });
  const packagesWithFlexibleVersion = propertyToApplyChange in packageBeingMigrated && findDependenciesWithFlexibleVersion(packageBeingMigrated[propertyToApplyChange], applicableUpdates);
  const updatedPackages = (0, _merge.default)(packageBeingMigrated[propertyToApplyChange], (0, _pick.default)(allItemsToUpdate, applicableUpdates));
  if (!strictVersion) {
    if (typeof packagesWithFlexibleVersion === 'object') {
      return updatePackageWithFlexibleVersion(updatedPackages, packagesWithFlexibleVersion);
    }
  }
  return updatedPackages;
});
const applyRenames = (action, strictVersion) => source => applyOperations(source, action.rename || {}, (packageBeingMigrated, propertyToApplyChange, itemsToRename) => {
  (0, _forEach.default)(itemsToRename, itemToRename => {
    (0, _cliCommon.logYellow)("Renaming ".concat(Object.keys(itemToRename)[0], " from ").concat(propertyToApplyChange));
  });
  const filteredItems = Object.entries(itemsToRename).filter(_ref => {
    let _ref2 = (0, _slicedToArray2.default)(_ref, 1),
      oldPackageName = _ref2[0];
    return Object.keys(packageBeingMigrated[propertyToApplyChange]).includes(oldPackageName);
  });
  const oldPackages = filteredItems.map(_ref3 => {
    let _ref4 = (0, _slicedToArray2.default)(_ref3, 1),
      oldDependency = _ref4[0];
    return oldDependency;
  });
  const newPackages = filteredItems.reduce((acc, _ref5) => {
    let _ref6 = (0, _slicedToArray2.default)(_ref5, 2),
      renamedDependency = _ref6[1];
    return {
      ...acc,
      ...renamedDependency
    };
  }, {});
  const propertyWithRemovals = (0, _omit.default)(packageBeingMigrated[propertyToApplyChange], oldPackages);
  const packagesWithFlexibleVersion = propertyToApplyChange in packageBeingMigrated && findDependenciesWithFlexibleVersion(packageBeingMigrated[propertyToApplyChange], oldPackages);
  const renamedPackages = (0, _merge.default)(propertyWithRemovals, newPackages);
  if (!strictVersion) {
    if (typeof packagesWithFlexibleVersion === 'object') {
      return findRenamedPackageAndApplyFlexibleVersion(renamedPackages, packagesWithFlexibleVersion, filteredItems);
    }
  }
  return renamedPackages;
});
const applyPackageMigrationAction = (action, packageSource, strictVersion) => (0, _flow.default)(applyRemovals(action), applyInclusions(action), applyUpdates(action, strictVersion), applyRenames(action, strictVersion))(packageSource);
exports.applyPackageMigrationAction = applyPackageMigrationAction;
const findDependenciesWithFlexibleVersion = (dependencies, packageListToCheck) => Object.entries(dependencies).reduce((depWithFlexiblelVersion, _ref7) => {
  let _ref8 = (0, _slicedToArray2.default)(_ref7, 2),
    dep = _ref8[0],
    version = _ref8[1];
  const rangePrefix = (0, _versionRange.getPrefixVersionRange)(version);
  if (rangePrefix && packageListToCheck.includes(dep)) {
    depWithFlexiblelVersion[dep] = rangePrefix;
  }
  return depWithFlexiblelVersion;
}, {});
const findRenamedPackageAndApplyFlexibleVersion = (dependencies, packageListToCheck, packageRenameMap) => {
  const filteredRenamedData = packageRenameMap.filter(_ref9 => {
    let _ref10 = (0, _slicedToArray2.default)(_ref9, 2),
      packageToBeRenamed = _ref10[0],
      _ = _ref10[1];
    return Object.keys(packageListToCheck).includes(packageToBeRenamed);
  });
  const renamedPackageWithFlexibleVersion = filteredRenamedData.reduce((packageMapWithRangePrefix, _ref11) => {
    let _ref12 = (0, _slicedToArray2.default)(_ref11, 2),
      key = _ref12[0],
      value = _ref12[1];
    const packageName = Object.keys(value)[0];
    const versionPrefix = packageListToCheck[key];
    if (versionPrefix) {
      packageMapWithRangePrefix[packageName] = versionPrefix;
    }
    return packageMapWithRangePrefix;
  }, {});
  return updatePackageWithFlexibleVersion(dependencies, renamedPackageWithFlexibleVersion);
};
const updatePackageWithFlexibleVersion = (dependencies, packageMapToCheck) => Object.keys(dependencies).reduce((acc, dep) => {
  const version = dependencies[dep];
  const packageWithFelxibleVersion = Object.keys(packageMapToCheck);
  const rangePrefix = packageMapToCheck[dep];
  if (packageWithFelxibleVersion.includes(dep) && !version.startsWith(rangePrefix)) {
    acc[dep] = "".concat(rangePrefix).concat(version);
  } else {
    acc[dep] = version;
  }
  return acc;
}, {});