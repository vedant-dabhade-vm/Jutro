"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
require("core-js/modules/es.string.replace.js");
var _caseSensitivePathsWebpackPlugin = _interopRequireDefault(require("case-sensitive-paths-webpack-plugin"));
var _cssMinimizerWebpackPlugin = _interopRequireDefault(require("css-minimizer-webpack-plugin"));
var _forkTsCheckerWebpackPlugin = _interopRequireDefault(require("fork-ts-checker-webpack-plugin"));
var _fs = require("fs");
var _htmlWebpackPlugin = _interopRequireDefault(require("html-webpack-plugin"));
var _miniCssExtractPlugin = _interopRequireDefault(require("mini-css-extract-plugin"));
var _path = _interopRequireDefault(require("path"));
var _InlineChunkHtmlPlugin = _interopRequireDefault(require("react-dev-utils/InlineChunkHtmlPlugin"));
var _InterpolateHtmlPlugin = _interopRequireDefault(require("react-dev-utils/InterpolateHtmlPlugin"));
var _ModuleNotFoundPlugin = _interopRequireDefault(require("react-dev-utils/ModuleNotFoundPlugin"));
var _resolve = _interopRequireDefault(require("resolve"));
var _terserWebpackPlugin = _interopRequireDefault(require("terser-webpack-plugin"));
var _webpack = _interopRequireDefault(require("webpack"));
var _webpackManifestPlugin = require("webpack-manifest-plugin");
var _webpackStatsPlugin = require("webpack-stats-plugin");
var _workboxWebpackPlugin = _interopRequireDefault(require("workbox-webpack-plugin"));
var _reactRefreshWebpackPlugin = _interopRequireDefault(require("@pmmmwh/react-refresh-webpack-plugin"));
var _env = require("../../../utils/env");
var _getModules = require("../../getModules");
var _helpers = require("../utils/helpers");
var _styleLoaderInsertFactory = require("../utils/styleLoaderInsertFactory");
var _env2 = require("./env");
var _paths = _interopRequireDefault(require("./paths"));
var _default = async (webpackEnv, overrides) => {
  const paths = (0, _paths.default)();
  const modules = await (0, _getModules.getModules)(paths);
  const shouldUseSourceMap = process.env.GENERATE_SOURCEMAP !== 'false';
  const shouldInlineRuntimeChunk = process.env.INLINE_RUNTIME_CHUNK !== 'false';
  const hasTsConfig = (0, _fs.existsSync)(paths.appTsConfig);
  const imageInlineSizeLimit = parseInt(process.env.IMAGE_INLINE_SIZE_LIMIT || '10000', 10);
  const shouldWriteStatsToFile = process.env.writeBuildStatsToFile === 'true';
  const isEnvDevelopment = webpackEnv === _env.DEVELOPMENT_ENV;
  const isEnvProduction = webpackEnv === _env.PRODUCTION_ENV;
  const _ref = overrides || {},
    config = _ref.config;
  const _ref2 = config || {},
    _ref2$skipTsChecks = _ref2.skipTsChecks,
    skipTsChecks = _ref2$skipTsChecks === void 0 ? false : _ref2$skipTsChecks;
  const isEnvProductionProfile = isEnvProduction && process.argv.includes('--profile');
  const env = (0, _env2.getClientEnvironment)({
    publicUrl: paths.publicUrlOrPath.replace(/\/$/, '')
  });
  const shouldUseReactRefresh = env.raw.FAST_REFRESH;
  const extOutput = isEnvProduction || isEnvDevelopment ? {
    chunkFilename: isEnvDevelopment ? 'static/js/[name].chunk.js' : 'static/js/[name].[contenthash:8].chunk.js',
    filename: isEnvDevelopment ? 'static/js/bundle.js' : 'static/js/[name].[contenthash:8].js',
    devtoolModuleFilenameTemplate: info => (isEnvDevelopment ? _path.default.resolve(info.absoluteResourcePath) : _path.default.relative(paths.appSrc, info.absoluteResourcePath)).replace(/\\/g, '/')
  } : {};
  const prodSourceMaps = shouldUseSourceMap ? 'source-map' : false;
  return {
    target: ['browserslist'],
    mode: isEnvProduction ? 'production' : isEnvDevelopment && _env.DEVELOPMENT_ENV || 'none',
    bail: isEnvProduction,
    devtool: isEnvProduction ? prodSourceMaps : isEnvDevelopment && 'cheap-module-source-map',
    entry: [paths.appIndexJs],
    output: {
      path: paths.appBuild,
      pathinfo: isEnvDevelopment,
      assetModuleFilename: 'static/media/[name].[hash][ext]',
      publicPath: paths.publicUrlOrPath,
      ...extOutput
    },
    cache: {
      type: 'filesystem',
      version: (0, _helpers.createEnvironmentHash)(env.raw),
      cacheDirectory: paths.appWebpackCache,
      store: 'pack',
      buildDependencies: {
        defaultWebpack: ['webpack/lib/'],
        config: [__filename],
        tsconfig: [paths.appTsConfig, paths.appJsConfig].filter(f => (0, _fs.existsSync)(f))
      }
    },
    watchOptions: {
      ignored: /node_modules/
    },
    infrastructureLogging: {
      level: 'none'
    },
    optimization: {
      minimize: isEnvProduction,
      minimizer: [new _terserWebpackPlugin.default({
        terserOptions: {
          parse: {
            ecma: 2020
          },
          compress: {
            ecma: 5,
            comparisons: false,
            inline: 2
          },
          mangle: {
            safari10: true
          },
          keep_classnames: isEnvProductionProfile,
          keep_fnames: isEnvProductionProfile,
          output: {
            ecma: 5,
            comments: false,
            ascii_only: true
          }
        }
      }), new _cssMinimizerWebpackPlugin.default()],
      ...(isEnvProduction && {
        splitChunks: {
          chunks: 'all',
          minSize: 20000,
          minRemainingSize: 0,
          minChunks: 1,
          maxAsyncRequests: 30,
          maxInitialRequests: 30,
          enforceSizeThreshold: 50000,
          cacheGroups: {
            vendors: {
              test: /[\\/](node_modules|packages)[\\/]/,
              priority: -10,
              reuseExistingChunk: true
            },
            intls: {
              enforce: true,
              test: /[\\/]node_modules[\\/]@formatjs[\\/]intl-displaynames[\\/]locale-data/,
              name: 'intls',
              chunks: 'all'
            },
            configs: {
              enforce: true,
              test: /config[\\/]config\.json/,
              filename: 'static/js/config.[contenthash:8].chunk.js'
            }
          }
        }
      })
    },
    resolve: {
      modules: ['node_modules', paths.appNodeModules].concat(modules.additionalModulePaths || []),
      extensions: ['.web.mjs', '.mjs', '.web.js', '.js', '.web.ts', '.ts', '.web.tsx', '.tsx', '.json', '.web.jsx', '.jsx'],
      alias: {
        ...(isEnvProductionProfile && {
          'react-dom$': 'react-dom/profiling',
          'scheduler/tracing': 'scheduler/tracing-profiling'
        }),
        ...modules.webpackAliases
      },
      fallback: {
        os: require.resolve('os-browserify/browser'),
        url: require.resolve('url'),
        'process/browser': require.resolve('process/browser')
      }
    },
    ignoreWarnings: [/Failed to parse source map/],
    module: {
      strictExportPresence: true,
      rules: [shouldUseSourceMap && {
        enforce: 'pre',
        exclude: /@babel(?:\/|\\{1,2})runtime/,
        test: /\.(js|mjs|jsx|ts|tsx|css)$/,
        loader: require.resolve('source-map-loader')
      }, {
        oneOf: [{
          test: [/\.bmp$/, /\.gif$/, /\.jpe?g$/, /\.png$/],
          type: 'asset',
          parser: {
            dataUrlCondition: {
              maxSize: imageInlineSizeLimit
            }
          }
        }, {
          test: /\.svg$/,
          type: 'asset/resource',
          generator: {
            filename: 'static/media/[name].[hash][ext]'
          },
          issuer: {
            and: [/\.(ts|tsx|js|jsx|md|mdx)$/]
          }
        }, {
          exclude: [/^$/, /\.(js|mjs|jsx|ts|tsx)$/, /\.html$/, /\.json$/],
          type: 'asset/resource'
        }]
      }].filter(Boolean)
    },
    plugins: [new _htmlWebpackPlugin.default(Object.assign({}, {
      inject: true,
      template: paths.appHtml
    }, isEnvProduction ? {
      minify: {
        removeComments: true,
        collapseWhitespace: true,
        removeRedundantAttributes: true,
        useShortDoctype: true,
        removeEmptyAttributes: true,
        removeStyleLinkTypeAttributes: true,
        keepClosingSlash: true,
        minifyJS: true,
        minifyCSS: true,
        minifyURLs: true
      }
    } : undefined)), isEnvProduction && shouldInlineRuntimeChunk && new _InlineChunkHtmlPlugin.default(_htmlWebpackPlugin.default, [/runtime-.+[.]js/]), new _InterpolateHtmlPlugin.default(_htmlWebpackPlugin.default, env.raw), new _ModuleNotFoundPlugin.default(paths.appPath), new _webpack.default.DefinePlugin(env.stringified), isEnvDevelopment && shouldUseReactRefresh && new _reactRefreshWebpackPlugin.default({
      overlay: false
    }), isEnvDevelopment && new _caseSensitivePathsWebpackPlugin.default(), isEnvProduction && new _miniCssExtractPlugin.default({
      filename: 'static/css/[name].[contenthash:8].css',
      chunkFilename: 'static/css/[name].[contenthash:8].chunk.css',
      insert: (0, _styleLoaderInsertFactory.styleLoaderInsertFactory)()
    }), new _webpackManifestPlugin.WebpackManifestPlugin({
      fileName: 'asset-manifest.json',
      publicPath: paths.publicUrlOrPath,
      generate: (seed, files, entrypoints) => {
        const manifestFiles = files.reduce((manifest, file) => {
          manifest[file.name] = file.path;
          return manifest;
        }, seed);
        const entrypointFiles = entrypoints.main.filter(fileName => !fileName.endsWith('.map'));
        return {
          files: manifestFiles,
          entrypoints: entrypointFiles
        };
      }
    }), new _webpack.default.IgnorePlugin({
      resourceRegExp: /^\.\/locale$/,
      contextRegExp: /moment$/
    }), new _webpack.default.ProvidePlugin({
      Buffer: ['buffer', 'Buffer'],
      process: 'process/browser'
    }), isEnvProduction && (0, _fs.existsSync)(paths.swSrc) && new _workboxWebpackPlugin.default.InjectManifest({
      swSrc: paths.swSrc,
      dontCacheBustURLsMatching: /\.[0-9a-f]{8}\./,
      exclude: [/\.map$/, /asset-manifest\.json$/, /LICENSE/],
      maximumFileSizeToCacheInBytes: 5 * 1024 * 1024
    }), hasTsConfig && !skipTsChecks && new _forkTsCheckerWebpackPlugin.default({
      async: isEnvDevelopment,
      typescript: {
        typescriptPath: _resolve.default.sync('typescript', {
          basedir: paths.appNodeModules
        }),
        configOverwrite: {
          compilerOptions: {
            sourceMap: isEnvProduction ? shouldUseSourceMap : isEnvDevelopment,
            skipLibCheck: true,
            inlineSourceMap: false,
            declarationMap: false,
            noEmit: true,
            incremental: true,
            tsBuildInfoFile: paths.appTsBuildInfoFile
          }
        },
        context: paths.appPath,
        diagnosticOptions: {
          syntactic: true
        },
        mode: 'write-references'
      },
      issue: {
        include: [{
          file: '../**/src/**/*.{ts,tsx,js,jsx}'
        }, {
          file: '**/src/**/*.{ts,tsx,js,jsx}'
        }],
        exclude: [{
          file: '**/src/**/__tests__/**'
        }, {
          file: '**/src/**/?(*.){spec|test}.*'
        }, {
          file: '**/src/setupProxy.*'
        }, {
          file: '**/src/setupTests.*'
        }, {
          file: '**/node_modules/**'
        }]
      },
      logger: {
        infrastructure: 'silent'
      }
    }), shouldWriteStatsToFile && new _webpackStatsPlugin.StatsWriterPlugin({
      fields: null,
      async transform(data, context) {
        const _require = require('json-stream-stringify'),
          JsonStreamStringify = _require.JsonStreamStringify;
        const outputPath = context === null || context === void 0 ? void 0 : context.compiler.options.output.path;
        const filePath = _path.default.join(outputPath, 'bundle-stats.json');
        await _fs.promises.mkdir(outputPath, {
          recursive: true
        });
        const jsonStream = new JsonStreamStringify(data, undefined, 2);
        const writeStream = (0, _fs.createWriteStream)(filePath);
        return new Promise((res, reject) => {
          jsonStream.pipe(writeStream);
          jsonStream.on('error', err => reject(new Error("Error saving build stats to a file - ".concat(err))));
        });
      }
    })].filter(Boolean),
    performance: false
  };
};
exports.default = _default;