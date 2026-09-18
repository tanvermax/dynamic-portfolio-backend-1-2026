"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Contact = void 0;
// src/modules/contact/contact.model.ts
const mongoose_1 = require("mongoose");
const contact_interface_1 = require("./contact.interface");
const replySchema = new mongoose_1.Schema({
    message: { type: String, required: true },
    repliedBy: { type: mongoose_1.Schema.Types.ObjectId, ref: "User" },
    repliedByName: { type: String },
    repliedAt: { type: Date, default: Date.now },
}, { _id: true });
const contactSchema = new mongoose_1.Schema({
    ticketNumber: {
        type: String,
        required: true,
        unique: true,
        default: () => {
            const year = new Date().getFullYear();
            const random = Math.floor(100000 + Math.random() * 900000);
            return `TKT-${year}-${random}`;
        },
    },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    company: { type: String, required: true },
    subject: {
        type: String,
        enum: Object.values(contact_interface_1.ContactSubject),
        default: contact_interface_1.ContactSubject.GENERAL,
    },
    message: { type: String, required: true },
    priority: {
        type: String,
        enum: Object.values(contact_interface_1.ContactPriority),
        default: contact_interface_1.ContactPriority.STANDARD,
    },
    status: {
        type: String,
        enum: Object.values(contact_interface_1.ContactStatus),
        default: contact_interface_1.ContactStatus.NEW,
    },
    adminNote: { type: String },
    replies: [replySchema],
    assignedTo: { type: mongoose_1.Schema.Types.ObjectId, ref: "User" },
    resolvedAt: { type: Date },
}, { timestamps: true });
contactSchema.pre("save", function (next) {
    if (!this.ticketNumber) {
        const year = new Date().getFullYear();
        const random = Math.floor(100000 + Math.random() * 900000);
        this.ticketNumber = `TKT-${year}-${random}`;
    }
    next();
});
exports.Contact = (0, mongoose_1.model)("Contact", contactSchema);
