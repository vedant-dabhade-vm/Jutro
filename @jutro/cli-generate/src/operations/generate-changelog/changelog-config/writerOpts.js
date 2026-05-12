"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _compareFunc = _interopRequireDefault(require("compare-func"));
var _fs = require("fs");
var _path = require("path");
const importantCommitTypes = {
  feat: 'Features',
  fix: 'Bug Fixes',
  perf: 'Performance Improvements',
  revert: 'Reverts'
};
const optionalCommitTypes = {
  docs: 'Documentation',
  refactor: 'Code Refactoring',
  test: 'Tests',
  chore: 'Auxiliary'
};
const allCommitTypes = {
  ...importantCommitTypes,
  ...optionalCommitTypes
};
const getTemplatePath = type => (0, _path.resolve)(require.resolve('@jutro/cli-generate'), "../../assets/templates/changelog/".concat(type, ".handlebars"));
const getWriterOpts = () => ({
  transform: commit => {
    const discard = !commit.notes || commit.notes.length === 0;
    const commitTypes = discard ? importantCommitTypes : allCommitTypes;
    if (!commit.type || !commitTypes[commit.type]) {
      return false;
    }
    commit.type = commit.type && commitTypes[commit.type];
    if (commit.scope === '*') {
      commit.scope = '';
    }
    if (typeof commit.hash === 'string') {
      commit.hash = commit.hash.substring(0, 7);
    }
    return commit;
  },
  groupBy: 'type',
  commitGroupsSort: 'title',
  commitsSort: ['scope', 'subject'],
  noteGroupsSort: 'title',
  notesSort: _compareFunc.default,
  mainTemplate: (0, _fs.readFileSync)(getTemplatePath('template'), 'utf-8'),
  headerPartial: (0, _fs.readFileSync)(getTemplatePath('header'), 'utf-8'),
  commitPartial: (0, _fs.readFileSync)(getTemplatePath('commit'), 'utf-8'),
  footerPartial: (0, _fs.readFileSync)(getTemplatePath('footer'), 'utf-8')
});
const writerOpts = getWriterOpts();
var _default = exports.default = writerOpts;