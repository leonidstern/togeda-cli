var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var inline0_exports = {};
__export(inline0_exports, {
  encodeShortText: () => encodeShortText,
  shortTextCodeUnit: () => shortTextCodeUnit
});
module.exports = __toCommonJS(inline0_exports);
const charCodeAt = Function.call.bind(String.prototype.charCodeAt);
function shortTextCodeUnit(text) {
  if (typeof text !== "string")
    return -1;
  if (text.length === 0)
    return -2;
  if (text.length === 1)
    return charCodeAt(text, 0);
  return text.length <= 42 ? -3 : -1;
}
let shortTextEncoder;
function encodeShortText(text, target) {
  try {
    if (typeof TextEncoder !== "function")
      return -1;
    shortTextEncoder ??= new TextEncoder();
    if (typeof shortTextEncoder.encodeInto !== "function")
      return -1;
    return shortTextEncoder.encodeInto(text, target).written;
  } catch {
    return -1;
  }
}
