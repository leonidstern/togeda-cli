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
var inline2_exports = {};
__export(inline2_exports, {
  singlePeerImportStatus: () => singlePeerImportStatus
});
module.exports = __toCommonJS(inline2_exports);
const ImportStatusMap = Map;
const setImportStatus = Function.call.bind(Map.prototype.set);
function singlePeerImportStatus(peer, start, end) {
  const success = new ImportStatusMap();
  setImportStatus(success, peer, { start, end });
  return { success, pending: null };
}
