"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _classCallCheck2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/classCallCheck"));
var _createClass2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/createClass"));
var _inherits2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/inherits"));
var _possibleConstructorReturn2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/possibleConstructorReturn"));
var _getPrototypeOf2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/getPrototypeOf"));
var _Config2 = require("../Config");
var _config = _interopRequireDefault(require("./config.json"));
function _createSuper(t) { var r = _isNativeReflectConstruct(); return function () { var e, o = (0, _getPrototypeOf2.default)(t); if (r) { var s = (0, _getPrototypeOf2.default)(this).constructor; e = Reflect.construct(o, arguments, s); } else e = o.apply(this, arguments); return (0, _possibleConstructorReturn2.default)(this, e); }; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function () { return !!t; })(); }
let CliCommonConfig = function (_Config) {
  (0, _inherits2.default)(CliCommonConfig, _Config);
  var _super = _createSuper(CliCommonConfig);
  function CliCommonConfig() {
    (0, _classCallCheck2.default)(this, CliCommonConfig);
    return _super.apply(this, arguments);
  }
  (0, _createClass2.default)(CliCommonConfig, [{
    key: "cliLogo",
    get: function () {
      var _this$cliLogoConfig;
      return ((_this$cliLogoConfig = this.cliLogoConfig) === null || _this$cliLogoConfig === void 0 ? void 0 : _this$cliLogoConfig.cliLogo) || _config.default.cliLogo;
    }
  }, {
    key: "cliLogger",
    get: function () {
      var _this$cliLogoConfig2;
      return ((_this$cliLogoConfig2 = this.cliLogoConfig) === null || _this$cliLogoConfig2 === void 0 ? void 0 : _this$cliLogoConfig2.cliLogger) || _config.default.cliLogger;
    }
  }, {
    key: "cliLogoFont",
    get: function () {
      var _this$cliLogoConfig3;
      return ((_this$cliLogoConfig3 = this.cliLogoConfig) === null || _this$cliLogoConfig3 === void 0 ? void 0 : _this$cliLogoConfig3.cliLogoFont) || _config.default.cliLogoFont;
    }
  }]);
  return CliCommonConfig;
}(_Config2.Config);
var _default = exports.default = new CliCommonConfig();