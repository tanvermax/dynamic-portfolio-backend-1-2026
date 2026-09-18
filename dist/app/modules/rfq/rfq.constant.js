"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RFQStatusOptions = exports.PriorityOptions = exports.PaymentOptions = exports.DeliveryOptions = exports.IndustryOptions = void 0;
// src/modules/rfq/rfq.constant.ts
const rfq_interface_1 = require("./rfq.interface");
exports.IndustryOptions = [
    { value: rfq_interface_1.IndustryType.RMG, label: "Ready-Made Garments & Textiles" },
    { value: rfq_interface_1.IndustryType.CONSTRUCTION, label: "Construction & Infrastructure" },
    { value: rfq_interface_1.IndustryType.POWER, label: "Power, Energy & Electrical" },
    { value: rfq_interface_1.IndustryType.PHARMA, label: "Pharmaceuticals & Healthcare" },
    { value: rfq_interface_1.IndustryType.OTHER, label: "Other Industrial Sector" },
];
exports.DeliveryOptions = [
    { value: rfq_interface_1.DeliveryTimeline.URGENT, label: "Urgent (Within 3–5 Days)" },
    { value: rfq_interface_1.DeliveryTimeline.STANDARD, label: "Standard (7–14 Days)" },
    { value: rfq_interface_1.DeliveryTimeline.SCHEDULED, label: "Scheduled Monthly Delivery" },
];
exports.PaymentOptions = [
    { value: rfq_interface_1.PaymentTerms.CASH, label: "Advance / Bank Transfer" },
    { value: rfq_interface_1.PaymentTerms.LC, label: "Letter of Credit (L/C)" },
    { value: rfq_interface_1.PaymentTerms.CREDIT, label: "30-Day Corporate Credit" },
];
exports.PriorityOptions = [
    { value: rfq_interface_1.RFQPriority.STANDARD, label: "Standard (48-72 Hours)" },
    { value: rfq_interface_1.RFQPriority.HIGH, label: "High (24 Hours)" },
    { value: rfq_interface_1.RFQPriority.URGENT, label: "Urgent (4 Hours)" },
];
exports.RFQStatusOptions = [
    { value: "PENDING", label: "Pending" },
    { value: "UNDER_REVIEW", label: "Under Review" },
    { value: "APPROVED", label: "Approved" },
    { value: "REJECTED", label: "Rejected" },
    { value: "QUOTED", label: "Quoted" },
    { value: "CONVERTED_TO_ORDER", label: "Converted to Order" },
];
