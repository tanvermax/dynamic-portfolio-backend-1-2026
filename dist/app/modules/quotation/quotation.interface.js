"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuotationStatus = exports.SlaPriority = void 0;
var SlaPriority;
(function (SlaPriority) {
    SlaPriority["STANDARD"] = "STANDARD";
    SlaPriority["HIGH"] = "HIGH";
    SlaPriority["URGENT"] = "URGENT";
})(SlaPriority || (exports.SlaPriority = SlaPriority = {}));
var QuotationStatus;
(function (QuotationStatus) {
    QuotationStatus["PENDING"] = "PENDING";
    QuotationStatus["UNDER_REVIEW"] = "UNDER_REVIEW";
    QuotationStatus["QUOTED"] = "QUOTED";
    QuotationStatus["REJECTED"] = "REJECTED";
})(QuotationStatus || (exports.QuotationStatus = QuotationStatus = {}));
