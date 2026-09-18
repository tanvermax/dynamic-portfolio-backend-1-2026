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
exports.contactService = void 0;
// src/modules/contact/contact.service.ts
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const AppError_1 = __importDefault(require("../../errorHelper/AppError"));
const contact_interface_1 = require("./contact.interface");
const contact_model_1 = require("./contact.model");
// 📝 Create Contact
const createContact = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield contact_model_1.Contact.create(payload);
    return result;
});
// 📋 Get all contacts (Admin)
const getAllContacts = (...args_1) => __awaiter(void 0, [...args_1], void 0, function* (query = {}) {
    const { status, priority, search } = query;
    const filter = {};
    if (status)
        filter.status = status;
    if (priority)
        filter.priority = priority;
    if (search) {
        filter.$or = [
            { name: { $regex: search, $options: "i" } },
            { email: { $regex: search, $options: "i" } },
            { company: { $regex: search, $options: "i" } },
            { ticketNumber: { $regex: search, $options: "i" } },
        ];
    }
    const result = yield contact_model_1.Contact.find(filter).sort({ createdAt: -1 });
    return result;
});
// 🔍 Get Contact By ID
const getContactById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield contact_model_1.Contact.findById(id);
    if (!result) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Contact not found");
    }
    return result;
});
// 📊 Get Contact Stats
const getContactStats = () => __awaiter(void 0, void 0, void 0, function* () {
    const total = yield contact_model_1.Contact.countDocuments();
    const newCount = yield contact_model_1.Contact.countDocuments({ status: contact_interface_1.ContactStatus.NEW });
    const inProgress = yield contact_model_1.Contact.countDocuments({
        status: contact_interface_1.ContactStatus.IN_PROGRESS,
    });
    const replied = yield contact_model_1.Contact.countDocuments({ status: contact_interface_1.ContactStatus.REPLIED });
    const resolved = yield contact_model_1.Contact.countDocuments({
        status: contact_interface_1.ContactStatus.RESOLVED,
    });
    const critical = yield contact_model_1.Contact.countDocuments({
        priority: "critical",
    });
    return {
        total,
        newCount,
        inProgress,
        replied,
        resolved,
        critical,
    };
});
// 🔄 Update Contact Status
const updateContactStatus = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const contact = yield contact_model_1.Contact.findById(id);
    if (!contact) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Contact not found");
    }
    contact.status = payload.status;
    if (payload.adminNote)
        contact.adminNote = payload.adminNote;
    if (payload.status === contact_interface_1.ContactStatus.RESOLVED) {
        contact.resolvedAt = new Date();
    }
    yield contact.save();
    return contact;
});
// 💬 Reply to Contact
const replyToContact = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const contact = yield contact_model_1.Contact.findById(id);
    if (!contact) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Contact not found");
    }
    if (!contact.replies)
        contact.replies = [];
    contact.replies.push({
        message: payload.message,
        repliedBy: payload.repliedBy,
        repliedByName: payload.repliedByName || "Admin",
        repliedAt: new Date(),
    });
    contact.status = contact_interface_1.ContactStatus.REPLIED;
    yield contact.save();
    return contact;
});
// 🗑️ Delete Contact
const deleteContact = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const contact = yield contact_model_1.Contact.findByIdAndDelete(id);
    if (!contact) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Contact not found");
    }
    return contact;
});
exports.contactService = {
    createContact,
    getAllContacts,
    getContactById,
    getContactStats,
    updateContactStatus,
    replyToContact,
    deleteContact,
};
