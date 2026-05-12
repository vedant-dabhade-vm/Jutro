"use strict";

require("core-js/modules/web.dom-collections.iterator.js");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getJSStats = void 0;
var _immer = require("immer");
var traverseTypes = _interopRequireWildcard(require("@babel/traverse"));
var _metrics = require("./metrics");
var _reducer = require("./reducer");
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
const traverseJSStats = (report, ast, stats) => stats.forEach(_ref => {
  let section = _ref.section,
    filterValue = _ref.filterValue,
    actions = _ref.actions;
  traverseTypes.default(ast, {
    enter(path) {
      const name = filterValue(path);
      if (name) {
        actions.forEach(action => {
          report[section] = (0, _reducer.reducer)(action(name), report[section]);
        });
      }
    }
  });
});
const getJSStats = (initialState, ast, projectPath) => {
  const stats = (0, _metrics.getMetrics)(ast, projectPath);
  return (0, _immer.produce)(initialState, draftState => traverseJSStats(draftState, ast, stats));
};
exports.getJSStats = getJSStats;