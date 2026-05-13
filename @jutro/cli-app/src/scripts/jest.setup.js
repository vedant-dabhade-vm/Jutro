"use strict";

const _require = require('fs'),
  existsSync = _require.existsSync;
[".env.".concat(process.env.NODE_ENV), '.env'].forEach(dotenvFile => existsSync(dotenvFile) && require('dotenv-expand')(require('dotenv').config({
  path: dotenvFile
})));