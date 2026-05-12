"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.styleLoaderInsertFactory = void 0;
const styleLoaderInsertFactory = () => {
  const cssScope = process.env.JUTRO_CSS_SCOPE;
  const linkArgName = 'linkTag';
  const scopeAttributeName = 'data-jutro-css-scope';
  const jutroStylesAttributeName = 'data-jutro-styles';
  const insertFunctionBody = "\n  if (!window.__JUTRO_SHELL_CONTEXT_LOADED__) {\n      window.__JUTRO_SHELL_CONTEXT_LOADED__ = true;\n      if(\"".concat(cssScope, "\") {\n        document.body.classList.add(\"").concat(cssScope, "\");\n      }\n    }\n    ").concat(linkArgName, ".setAttribute(\"").concat(scopeAttributeName, "\", \"").concat(cssScope, "\");\n\n    var isThemeBase = ").concat(linkArgName, ".tagName === 'STYLE' && ").concat(linkArgName, ".getAttribute('").concat(jutroStylesAttributeName, "') === 'themeBase';\n    if (isThemeBase) {\n      document.head.insertBefore(").concat(linkArgName, ", document.head.firstChild);\n      return;\n    }\n\n    var lastElementForCssScope = document.head.querySelector(\"[").concat(scopeAttributeName, "='").concat(cssScope, "']:last-of-type\");\n    if (lastElementForCssScope) {\n      lastElementForCssScope.after(").concat(linkArgName, ");\n    } else {\n      document.head.appendChild(").concat(linkArgName, ");\n    }\n  ");
  return new Function(linkArgName, insertFunctionBody);
};
exports.styleLoaderInsertFactory = styleLoaderInsertFactory;