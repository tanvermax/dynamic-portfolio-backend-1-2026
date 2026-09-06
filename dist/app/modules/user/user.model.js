"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
const mongoose_1 = require("mongoose");
const user_interface_1 = require("./user.interface");
const authproviderschema = new mongoose_1.Schema({
    provider: { type: String, required: true },
    providerId: { type: String, required: true },
}, {
    versionKey: false,
    _id: false,
});
const shippingAddressSchema = new mongoose_1.Schema({
    label: { type: String, default: "Main Site" },
    address: { type: String, required: true },
    city: { type: String, required: true },
    zone: { type: String },
    isDefault: { type: Boolean, default: false },
}, { _id: true });
const useSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    password: { type: String, select: false, required: true },
    role: {
        type: String,
        enum: Object.values(user_interface_1.Role),
        default: user_interface_1.Role.USER,
    },
    phone: { type: Number, index: true },
    picture: { type: String, default: null },
    address: { type: String },
    companyName: { type: String },
    binOrTaxId: { type: String },
    shippingAddresses: [shippingAddressSchema],
    isDeleted: { type: Boolean, default: false },
    isActive: {
        type: String,
        enum: Object.values(user_interface_1.IsActive),
        default: user_interface_1.IsActive.ACTIVE,
    },
    isVerified: { type: Boolean, default: false },
    auths: [authproviderschema],
}, {
    timestamps: true,
});
exports.User = (0, mongoose_1.model)("User", useSchema);
