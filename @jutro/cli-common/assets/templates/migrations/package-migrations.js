"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.packageMigrations = void 0;
const packageMigrations = exports.packageMigrations = [{
  description: 'Update jutro-platform dependencies/devDependencies',
  action: {
    update: {
      dependencies: {},
      devDependencies: {}
    }
  },
  applyTo: 'app|module'
}];