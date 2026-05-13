"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.metadataMigrations = void 0;
const metadataMigrations = exports.metadataMigrations = [{
  description: 'Default migration for each metadata file',
  action: (source, createFilter) => null,
  applyTo: 'app|module'
}];