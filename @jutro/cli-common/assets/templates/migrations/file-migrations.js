"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.fileMigrations = void 0;
const fileMigrations = exports.fileMigrations = [{
  description: 'Remove the Jutro Platform version in template-descriptor.json',
  file: '.template-info/template-descriptor.json',
  action: source => {
    if (source.jutroPlatformVersion) {
      delete source.jutroPlatformVersion;
    }
    return source;
  },
  applyTo: 'app|module'
}];