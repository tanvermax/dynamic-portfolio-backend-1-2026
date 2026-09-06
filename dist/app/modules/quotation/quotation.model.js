"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Quotation = void 0;
const mongoose_1 = require("mongoose");
const quotation_interface_1 = require("./quotation.interface");
const quotationItemSchema = new mongoose_1.Schema({
    productTitle: { type: String, required: true },
    quantity: { type: Number, required: true },
    unit: { type: String, default: "Pcs" },
}, { _id: false });
const quotationSchema = new mongoose_1.Schema({
    companyName: { type: String, required: true },
    contactPerson: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    items: [quotationItemSchema],
    priority: { type: String, enum: Object.values(quotation_interface_1.SlaPriority), default: quotation_interface_1.SlaPriority.STANDARD },
    status: { type: String, enum: Object.values(quotation_interface_1.QuotationStatus), default: quotation_interface_1.QuotationStatus.PENDING },
    offeredPrice: { type: Number },
    adminNote: { type: String },
}, { timestamps: true });
exports.Quotation = (0, mongoose_1.model)("Quotation", quotationSchema);
