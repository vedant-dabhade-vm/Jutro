"use strict";

const path = require('path');
const camelcase = require('camelcase');
module.exports = {
  process(src, filename) {
    const assetFilename = JSON.stringify(path.basename(filename));
    if (filename.match(/\.svg$/)) {
      const pascalCaseFilename = camelcase(path.parse(filename).name, {
        pascalCase: true
      });
      const componentName = "Svg".concat(pascalCaseFilename);
      return {
        code: "const React = require('react');\n                module.exports = {\n                  __esModule: true,\n                  default: ".concat(assetFilename, ",\n                  ReactComponent: React.forwardRef(function ").concat(componentName, "(props, ref) {\n                    return {\n                      $$typeof: Symbol.for('react.element'),\n                      type: 'svg',\n                      ref: ref,\n                      key: null,\n                      props: Object.assign({}, props, {\n                        children: ").concat(assetFilename, "\n                      })\n                    };\n                  }),\n                };")
      };
    }
    return {
      code: "module.exports = ".concat(assetFilename, ";")
    };
  }
};