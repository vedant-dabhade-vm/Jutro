"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.styleLoadersFactory = void 0;
var _postcssPrefixwrap = _interopRequireDefault(require("postcss-prefixwrap"));
var _paths = _interopRequireDefault(require("../configs/paths"));
var _getLocalIdentHelper = require("./getLocalIdentHelper");
var _styleLoaderInsertFactory = require("./styleLoaderInsertFactory");
const cssRegex = /\.css$/;
const cssModuleRegex = /\.module\.css$/;
const sassRegex = /\.(scss|sass)$/;
const groundedStylesSassRegex = /groundedStyles.scss/;
const groundedStylesCssRegex = /groundedStyles.css/;
const sassModuleRegex = /\.module\.(scss|sass)$/;
const jutroCssModulesRegEx = /[/\\]@?(jutro|business-patterns).*\.module.css$/;
const newComponentModulesRegEx = /packages[/\\]jutro-components[/\\]src[/\\](components)[/\\](?:.*[/\\])*\w+\.module\.scss$/;
const newComponentModulesClientSideRegEx = /node_modules[/\\]@?jutro[/\\]components[/\\](components)[/\\](?:.*[/\\])*\w+\.module\.(css|sass)$/;
const styleLoadersFactory = _ref => {
  let isEnvProduction = _ref.isEnvProduction,
    shouldUseSourceMap = _ref.shouldUseSourceMap,
    isEnvDevelopment = _ref.isEnvDevelopment,
    appClassNamesPrefix = _ref.appClassNamesPrefix;
  const paths = (0, _paths.default)();
  const jutroCssScope = process.env.JUTRO_CSS_SCOPE;
  const styleLoader = jutroStylesAttribute => {
    const attributes = jutroStylesAttribute ? {
      'data-jutro-styles': jutroStylesAttribute
    } : {};
    return {
      loader: require.resolve('style-loader'),
      options: {
        insert: (0, _styleLoaderInsertFactory.styleLoaderInsertFactory)(),
        attributes
      }
    };
  };
  const resolveUrlLoader = {
    loader: require.resolve('resolve-url-loader'),
    options: {
      sourceMap: isEnvProduction ? shouldUseSourceMap : isEnvDevelopment,
      root: paths.appSrc
    }
  };
  const postCssLoader = {
    loader: require.resolve('postcss-loader'),
    options: {
      postcssOptions: {
        ident: 'postcss',
        plugins: ['postcss-flexbugs-fixes', ['postcss-preset-env', {
          autoprefixer: {
            flexbox: 'no-2009'
          },
          stage: 3
        }], 'postcss-normalize', jutroCssScope && (0, _postcssPrefixwrap.default)(".".concat(jutroCssScope), {
          blacklist: ['groundedStyles.scss', 'groundedStyles.css']
        }), isEnvProduction && require('cssnano')]
      },
      sourceMap: isEnvProduction ? shouldUseSourceMap : isEnvDevelopment
    }
  };
  const baseCssLoader = {
    loader: require.resolve('css-loader'),
    options: {
      sourceMap: shouldUseSourceMap,
      importLoaders: 1,
      modules: {
        mode: 'icss'
      }
    }
  };
  const sassCssLoader = {
    loader: require.resolve('css-loader'),
    options: {
      importLoaders: 3,
      sourceMap: isEnvProduction ? shouldUseSourceMap : isEnvDevelopment,
      modules: {
        mode: 'icss'
      }
    }
  };
  const getLocalIdent = (loaderContext, localIdentName, localName, options) => {
    if (localName === jutroCssScope) {
      return localName;
    }
    return (0, _getLocalIdentHelper.getLocalIdentHelper)(loaderContext, localIdentName, localName, options);
  };
  const sassCssModulesLoader = function (prefix) {
    let addClassHash = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    return {
      loader: require.resolve('css-loader'),
      options: {
        importLoaders: 3,
        sourceMap: isEnvProduction ? shouldUseSourceMap : isEnvDevelopment,
        modules: addClassHash ? {
          mode: 'local',
          localIdentName: "".concat(prefix, "__[name]__[local]__[hash:base64:6]"),
          getLocalIdent
        } : {
          mode: 'local',
          localIdentName: "".concat(prefix, "__[name]__[local]"),
          getLocalIdent
        }
      }
    };
  };
  const baseCssModulesLoader = prefix => ({
    loader: require.resolve('css-loader'),
    options: {
      sourceMap: isEnvProduction ? shouldUseSourceMap : isEnvDevelopment,
      importLoaders: 1,
      modules: {
        mode: 'local',
        localIdentName: "".concat(prefix, "__[name]__[local]"),
        getLocalIdent
      }
    }
  });
  const baseSassLoader = {
    loader: require.resolve('sass-loader'),
    options: {
      sourceMap: true
    }
  };
  const groundedStylesCssLoader = {
    test: groundedStylesCssRegex,
    exclude: cssModuleRegex,
    use: [styleLoader('themeBase'), baseCssLoader, postCssLoader],
    sideEffects: true
  };
  const cssLoader = {
    test: cssRegex,
    exclude: [cssModuleRegex, groundedStylesCssRegex],
    use: [styleLoader(), baseCssLoader, postCssLoader],
    sideEffects: true
  };
  const cssModulesLoader = {
    test: cssModuleRegex,
    exclude: jutroCssModulesRegEx,
    use: [styleLoader(), baseCssModulesLoader('app'), postCssLoader]
  };
  const jutroCssModulesLoader = {
    test: cssModuleRegex,
    include: jutroCssModulesRegEx,
    use: [styleLoader(), baseCssModulesLoader('jut'), postCssLoader]
  };
  const groundedStylesSassLoader = {
    test: groundedStylesSassRegex,
    use: [styleLoader('themeBase'), sassCssLoader, postCssLoader, resolveUrlLoader, baseSassLoader],
    sideEffects: true
  };
  const sassLoader = {
    test: sassRegex,
    exclude: [sassModuleRegex, groundedStylesSassRegex],
    use: [styleLoader(), sassCssLoader, postCssLoader, resolveUrlLoader, baseSassLoader],
    sideEffects: true
  };
  const sassModulesLoader = {
    test: sassModuleRegex,
    exclude: /packages[\\/]jutro/,
    use: [styleLoader(), sassCssModulesLoader(appClassNamesPrefix !== null && appClassNamesPrefix !== void 0 ? appClassNamesPrefix : 'app'), postCssLoader, resolveUrlLoader, baseSassLoader]
  };
  const jutroSassModulesLoaderForNewComponent = {
    test: sassModuleRegex,
    include: [file => newComponentModulesRegEx.test(file)],
    use: [styleLoader(), sassCssModulesLoader('jut', true), postCssLoader, resolveUrlLoader, baseSassLoader]
  };
  const jutroSassModulesLoader = {
    test: sassModuleRegex,
    include: /packages[\\/]jutro/,
    exclude: [file => newComponentModulesRegEx.test(file)],
    use: [styleLoader(), sassCssModulesLoader('jut'), postCssLoader, resolveUrlLoader, baseSassLoader]
  };
  const sassModulesLoaderForNewComponentClientSide = {
    test: cssModuleRegex,
    include: [file => newComponentModulesClientSideRegEx.test(file)],
    use: [styleLoader(), sassCssModulesLoader('jut', true), postCssLoader, resolveUrlLoader, baseSassLoader]
  };
  return [groundedStylesCssLoader, cssLoader, cssModulesLoader, jutroCssModulesLoader, groundedStylesSassLoader, sassLoader, sassModulesLoader, sassModulesLoaderForNewComponentClientSide, jutroSassModulesLoader, jutroSassModulesLoaderForNewComponent].filter(Boolean);
};
exports.styleLoadersFactory = styleLoadersFactory;