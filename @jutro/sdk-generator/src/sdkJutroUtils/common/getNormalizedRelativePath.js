"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getNormalizedRelativePath = void 0;
const path_1 = __importDefault(require("path"));
/**
 * Returns a normalized relative path from one directory to another.
 * The path is normalized to use forward slashes, regardless of the operating system.
 */
const getNormalizedRelativePath = (from, to) => path_1.default.relative(from, to).replace(/\\/g, '/');
exports.getNormalizedRelativePath = getNormalizedRelativePath;
