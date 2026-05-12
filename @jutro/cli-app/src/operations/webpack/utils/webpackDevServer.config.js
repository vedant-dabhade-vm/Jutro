"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = webpackDevServerConfig;
var _fs = require("fs");
var _evalSourceMapMiddleware = _interopRequireDefault(require("react-dev-utils/evalSourceMapMiddleware"));
var _ignoredFiles = _interopRequireDefault(require("react-dev-utils/ignoredFiles"));
var _noopServiceWorkerMiddleware = _interopRequireDefault(require("react-dev-utils/noopServiceWorkerMiddleware"));
var _redirectServedPathMiddleware = _interopRequireDefault(require("react-dev-utils/redirectServedPathMiddleware"));
var _paths = _interopRequireDefault(require("../configs/paths"));
const host = process.env.HOST || '0.0.0.0';
const sockHost = process.env.WDS_SOCKET_HOST;
const sockPath = process.env.WDS_SOCKET_PATH;
const sockPort = process.env.WDS_SOCKET_PORT;
function webpackDevServerConfig(proxy, allowedHost) {
  const paths = (0, _paths.default)();
  const disableFirewall = !proxy || process.env.DANGEROUSLY_DISABLE_HOST_CHECK === 'true';
  return {
    allowedHosts: disableFirewall ? 'all' : [allowedHost],
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': '*',
      'Access-Control-Allow-Headers': '*'
    },
    compress: true,
    static: {
      directory: paths.appPublic,
      publicPath: [paths.publicUrlOrPath],
      watch: {
        ignored: (0, _ignoredFiles.default)(paths.appSrc)
      }
    },
    client: {
      webSocketURL: {
        hostname: sockHost,
        pathname: sockPath,
        port: sockPort
      },
      overlay: true
    },
    devMiddleware: {
      publicPath: paths.publicUrlOrPath
    },
    host,
    historyApiFallback: {
      disableDotRule: true,
      index: paths.publicUrlOrPath
    },
    proxy,
    setupMiddlewares(middlewares, devServer) {
      if (!devServer) {
        throw new Error('webpack-dev-server is not defined');
      }
      const optionsRequestResponseMiddleware = (req, res, next) => {
        if (req.method === 'OPTIONS') {
          res.statusCode = 204;
          res.setHeader('Content-Length', '0');
          res.end();
          return;
        }
        next();
      };
      if ((0, _fs.existsSync)(paths.proxySetup)) {
        const setupProxy = require(paths.proxySetup);
        setupProxy(devServer.app);
      }
      middlewares.unshift({
        name: 'eval-source-map',
        path: '*',
        middleware: (0, _evalSourceMapMiddleware.default)(devServer)
      });
      middlewares.push({
        name: 'redirect-served-path',
        path: '*',
        middleware: (0, _redirectServedPathMiddleware.default)(paths.publicUrlOrPath)
      });
      middlewares.push({
        name: 'noop-service-worker',
        path: '*',
        middleware: (0, _noopServiceWorkerMiddleware.default)(paths.publicUrlOrPath)
      });
      middlewares.push({
        name: 'options-request-response',
        path: '*',
        middleware: optionsRequestResponseMiddleware
      });
      return middlewares;
    },
    ...(process.env.HTTPS === 'true' ? {
      server: 'https'
    } : {})
  };
}