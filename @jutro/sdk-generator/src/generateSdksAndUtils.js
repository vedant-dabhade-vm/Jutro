"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateSdksForJutro = void 0;
const chalk_1 = __importDefault(require("chalk"));
const path_1 = require("path");
const sdk_1 = require("./sdk");
const sdkJutroUtils_1 = require("./sdkJutroUtils");
const generateSdksForJutro = ({ dryRun, sdkConfigs, outputPath, jsonSchemaWithFieldsDynamicCalculation, jutroUtilsForDigitalSdkConfig, }) => __awaiter(void 0, void 0, void 0, function* () {
    yield (0, sdk_1.generateSdks)({
        dryRun,
        sdkConfigs,
        outputPath,
        jsonSchemaWithFieldsDynamicCalculation,
    });
    const initialOutputDir = (0, path_1.join)(outputPath || '.', 'src', 'generated');
    sdkConfigs.forEach(config => {
        if (!config.disableSchemaGeneration) {
            try {
                console.log(chalk_1.default.greenBright(`Generating Jutro utils for ${config.name} SDK`));
                (0, sdkJutroUtils_1.generateDigitalSdkUtils)({
                    outputPath: (0, path_1.join)(initialOutputDir, 'JutroUtils', config.name),
                    digitalSdkPath: (0, path_1.join)(initialOutputDir, config.name),
                    configForUtils: jutroUtilsForDigitalSdkConfig === null || jutroUtilsForDigitalSdkConfig === void 0 ? void 0 : jutroUtilsForDigitalSdkConfig[config.name],
                });
                console.log(chalk_1.default.greenBright(`Successfully generated Jutro utils for ${config.name} SDK`));
            }
            catch (error) {
                console.log(chalk_1.default.redBright(`Error generating Jutro utils for ${config.name} SDK`));
            }
        }
    });
});
exports.generateSdksForJutro = generateSdksForJutro;
