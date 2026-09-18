"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactSubject = exports.ContactStatus = exports.ContactPriority = void 0;
var ContactPriority;
(function (ContactPriority) {
    ContactPriority["STANDARD"] = "standard";
    ContactPriority["URGENT"] = "urgent";
    ContactPriority["CRITICAL"] = "critical";
})(ContactPriority || (exports.ContactPriority = ContactPriority = {}));
var ContactStatus;
(function (ContactStatus) {
    ContactStatus["NEW"] = "NEW";
    ContactStatus["IN_PROGRESS"] = "IN_PROGRESS";
    ContactStatus["REPLIED"] = "REPLIED";
    ContactStatus["RESOLVED"] = "RESOLVED";
    ContactStatus["CLOSED"] = "CLOSED";
})(ContactStatus || (exports.ContactStatus = ContactStatus = {}));
var ContactSubject;
(function (ContactSubject) {
    ContactSubject["GENERAL"] = "general";
    ContactSubject["RFQ"] = "rfq";
    ContactSubject["SUPPORT"] = "support";
    ContactSubject["PARTNERSHIP"] = "partnership";
    ContactSubject["COMPLAINT"] = "complaint";
})(ContactSubject || (exports.ContactSubject = ContactSubject = {}));
