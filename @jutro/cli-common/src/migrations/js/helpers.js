"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.stripNewlines = exports.lastPath = exports.insertAfterImports = exports.getMemberExists = exports.formatWithPrettier = void 0;
require("core-js/modules/es.string.replace.js");
require("core-js/modules/web.dom-collections.iterator.js");
var _jscodeshift = _interopRequireDefault(require("jscodeshift"));
var _sync = require("@prettier/sync");
const newLine = /\n|\r\n/gm;
const stripNewlines = input => input.replace(newLine, '');
exports.stripNewlines = stripNewlines;
const lastPath = c => c.at(-1).paths()[0];
exports.lastPath = lastPath;
const formatWithPrettier = function (input) {
  let parser = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'babel';
  return (0, _sync.format)(input, {
    parser,
    htmlWhitespaceSensitivity: 'ignore'
  });
};
exports.formatWithPrettier = formatWithPrettier;
const getMemberExists = (root, className, name) => {
  const classBody = root.find(_jscodeshift.default.ClassDeclaration, {
    id: {
      name: className
    }
  }).find(_jscodeshift.default.ClassBody);
  if (classBody && classBody.size()) {
    const _classBody$get = classBody.get(),
      node = _classBody$get.node;
    for (const _ref of node.body) {
      const key = _ref.key;
      if (key.name === name) {
        return true;
      }
    }
  }
  return false;
};
exports.getMemberExists = getMemberExists;
const insertProgramStatement = function (root) {
  const program = root.find(_jscodeshift.default.Program).at(0).nodes()[0];
  const firstProgramStatement = program.body[0];
  for (var _len = arguments.length, statements = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
    statements[_key - 1] = arguments[_key];
  }
  if (firstProgramStatement) {
    for (const field of ['comments', 'leadingComments']) {
      const comments = firstProgramStatement[field];
      if (comments) {
        comments.forEach(c => {
          delete c.loc;
          delete c.start;
          delete c.end;
          delete c.extra;
        });
        statements[0] = {
          ...statements[0],
          [field]: comments
        };
        delete firstProgramStatement[field];
        delete program[field];
      }
    }
  }
  program.body.unshift(...statements);
};
const insertAfterImports = (root, newStatement) => {
  const allImports = root.find(_jscodeshift.default.ImportDeclaration);
  if (allImports.size()) {
    lastPath(allImports).insertAfter(newStatement);
  } else {
    insertProgramStatement(root, newStatement);
  }
};
exports.insertAfterImports = insertAfterImports;