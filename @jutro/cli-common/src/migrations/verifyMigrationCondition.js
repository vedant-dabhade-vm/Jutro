"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.verifyMigrationCondition = void 0;
var _isNil = _interopRequireDefault(require("lodash/isNil"));
var _logging = require("../logging");
const verifyMigrationCondition = migrationScript => {
  if (!(0, _isNil.default)(migrationScript.condition) && !migrationScript.condition()) {
    (0, _logging.logBlueBright)("Skipping migration \"".concat(migrationScript.description ? migrationScript.description : '', "\" due to unmet condition"));
    return false;
  }
  return true;
};
exports.verifyMigrationCondition = verifyMigrationCondition;