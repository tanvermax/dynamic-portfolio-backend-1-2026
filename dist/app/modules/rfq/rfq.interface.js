"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentTerms = exports.DeliveryTimeline = exports.IndustryType = exports.RFQStatus = exports.RFQPriority = void 0;
var RFQPriority;
(function (RFQPriority) {
    RFQPriority["STANDARD"] = "STANDARD";
    RFQPriority["HIGH"] = "HIGH";
    RFQPriority["URGENT"] = "URGENT";
})(RFQPriority || (exports.RFQPriority = RFQPriority = {}));
var RFQStatus;
(function (RFQStatus) {
    RFQStatus["PENDING"] = "PENDING";
    RFQStatus["UNDER_REVIEW"] = "UNDER_REVIEW";
    RFQStatus["APPROVED"] = "APPROVED";
    RFQStatus["REJECTED"] = "REJECTED";
    RFQStatus["QUOTED"] = "QUOTED";
    RFQStatus["CONVERTED_TO_ORDER"] = "CONVERTED_TO_ORDER";
})(RFQStatus || (exports.RFQStatus = RFQStatus = {}));
var IndustryType;
(function (IndustryType) {
    IndustryType["RMG"] = "rmg";
    IndustryType["CONSTRUCTION"] = "construction";
    IndustryType["POWER"] = "power";
    IndustryType["PHARMA"] = "pharma";
    IndustryType["OTHER"] = "other";
})(IndustryType || (exports.IndustryType = IndustryType = {}));
var DeliveryTimeline;
(function (DeliveryTimeline) {
    DeliveryTimeline["URGENT"] = "urgent";
    DeliveryTimeline["STANDARD"] = "standard";
    DeliveryTimeline["SCHEDULED"] = "scheduled";
})(DeliveryTimeline || (exports.DeliveryTimeline = DeliveryTimeline = {}));
var PaymentTerms;
(function (PaymentTerms) {
    PaymentTerms["CASH"] = "cash";
    PaymentTerms["LC"] = "lc";
    PaymentTerms["CREDIT"] = "credit";
})(PaymentTerms || (exports.PaymentTerms = PaymentTerms = {}));
