"use strict";

const fs = require('fs');
const path = require('path');
const RULES_DIR = path.resolve(__dirname, '../../rules');
const cache = {};
module.exports = {
  get rules() {
    const cacheKey = JSON.stringify(RULES_DIR);
    if (!cache[cacheKey]) {
      const rules = Array.isArray(RULES_DIR) ? RULES_DIR : [RULES_DIR];
      const rulesObject = {};
      rules.forEach(rulesDir => {
        fs.readdirSync(rulesDir).filter(filename => filename.endsWith('.js') || filename.endsWith('.cjs') || filename.endsWith('.mjs')).map(filename => path.resolve(rulesDir, filename)).forEach(absolutePath => {
          const ruleName = path.basename(absolutePath, path.extname(absolutePath));
          if (rulesObject[ruleName]) {
            throw new Error("Found two rules with the same name: ".concat(ruleName));
          }
          rulesObject[ruleName] = require(absolutePath);
        });
      });
      cache[cacheKey] = rulesObject;
    }
    return cache[cacheKey];
  }
};