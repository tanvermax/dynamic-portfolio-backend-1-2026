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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Shipment = void 0;
const mongoose_1 = require("mongoose");
const shipment_interface_1 = require("./shipment.interface");
// ============================================
// Sub-schemas
// ============================================
const shippingAddressSchema = new mongoose_1.Schema({
    label: { type: String },
    address: { type: String, required: true },
    city: { type: String, required: true },
    zone: { type: String },
    country: { type: String, default: "Bangladesh" },
    zipCode: { type: String },
    phone: { type: String },
    contactPerson: { type: String },
}, { _id: false });
const shipmentItemSchema = new mongoose_1.Schema({
    productId: { type: mongoose_1.Schema.Types.ObjectId, ref: "Product" },
    productName: { type: String, required: true },
    sku: { type: String },
    quantity: { type: Number, required: true, min: 1 },
}, { _id: false });
const packageDimensionsSchema = new mongoose_1.Schema({
    length: { type: Number, default: 0, min: 0 },
    width: { type: Number, default: 0, min: 0 },
    height: { type: Number, default: 0, min: 0 },
    unit: { type: String, enum: ["cm", "in"], default: "cm" },
}, { _id: false });
const packageSchema = new mongoose_1.Schema({
    packageType: { type: String, required: true },
    weight: { type: Number, required: true, min: 0 },
    weightUnit: { type: String, enum: ["kg", "lbs"], default: "kg" },
    dimensions: {
        type: packageDimensionsSchema,
        default: () => ({}),
    },
    declaredValue: { type: Number, min: 0 },
    insurance: { type: Boolean, default: false },
    insuranceValue: { type: Number, min: 0 },
}, { _id: false });
const statusEntrySchema = new mongoose_1.Schema({
    status: {
        type: String,
        enum: Object.values(shipment_interface_1.ShipmentStatus),
        required: true,
    },
    location: { type: String },
    note: { type: String },
    updatedAt: { type: Date, default: Date.now },
    updatedBy: { type: mongoose_1.Schema.Types.ObjectId, ref: "User" },
    updatedByName: { type: String },
}, { _id: false });
const customerSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
}, { _id: false });
// ============================================
// Main Schema
// ============================================
const shipmentSchema = new mongoose_1.Schema({
    trackingId: {
        type: String,
        required: true,
        unique: true,
        index: true,
        uppercase: true,
    },
    orderId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Order",
        required: true,
        index: true,
    },
    orderNumber: { type: String, required: true, index: true },
    userId: { type: mongoose_1.Schema.Types.ObjectId, ref: "User", index: true },
    customer: { type: customerSchema, required: true },
    shippingAddress: { type: shippingAddressSchema, required: true },
    items: { type: [shipmentItemSchema], default: [] },
    carrierName: { type: String },
    carrierContact: { type: String },
    serviceType: { type: String },
    driverName: { type: String },
    driverContact: { type: String },
    vehicleNumber: { type: String },
    packageInfo: { type: packageSchema, required: true },
    currentStatus: {
        type: String,
        enum: Object.values(shipment_interface_1.ShipmentStatus),
        default: shipment_interface_1.ShipmentStatus.PENDING,
        index: true,
    },
    priority: {
        type: String,
        enum: Object.values(shipment_interface_1.ShipmentPriority),
        default: shipment_interface_1.ShipmentPriority.STANDARD,
    },
    statusHistory: { type: [statusEntrySchema], default: [] },
    estimatedDeliveryDate: { type: Date },
    actualDeliveryDate: { type: Date },
    dispatchedAt: { type: Date },
    specialInstructions: { type: String },
    adminNote: { type: String },
    createdBy: { type: mongoose_1.Schema.Types.ObjectId, ref: "User" },
    updatedBy: { type: mongoose_1.Schema.Types.ObjectId, ref: "User" },
    isDeleted: { type: Boolean, default: false, index: true },
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
});
// ============================================
// Indexes
// ============================================
shipmentSchema.index({ createdAt: -1 });
shipmentSchema.index({ currentStatus: 1, isDeleted: 1 });
shipmentSchema.index({ "customer.email": 1 });
// ============================================
// Auto-generate Tracking ID: TRK-YYYY-NNNNNN
// ============================================
shipmentSchema.pre("validate", function (next) {
    return __awaiter(this, void 0, void 0, function* () {
        if (this.trackingId)
            return next();
        const year = new Date().getFullYear();
        const prefix = `TRK-${year}-`;
        const ShipmentModel = this.constructor;
        const last = yield ShipmentModel.findOne({
            trackingId: { $regex: `^${prefix}` },
        })
            .sort({ trackingId: -1 })
            .select("trackingId")
            .lean();
        let nextSeq = 1;
        if (last === null || last === void 0 ? void 0 : last.trackingId) {
            const parts = last.trackingId.split("-");
            const lastSeq = parseInt(parts[2], 10);
            if (!isNaN(lastSeq))
                nextSeq = lastSeq + 1;
        }
        this.trackingId = `${prefix}${String(nextSeq).padStart(6, "0")}`;
        next();
    });
});
exports.Shipment = (0, mongoose_1.model)("Shipment", shipmentSchema);
