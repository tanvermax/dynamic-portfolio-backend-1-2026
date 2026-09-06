"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShipmentTracking = void 0;
const mongoose_1 = require("mongoose");
const tracking_interface_1 = require("./tracking.interface");
const statusUpdateSchema = new mongoose_1.Schema({
    status: { type: String, enum: Object.values(tracking_interface_1.ShipmentStatus), required: true },
    location: { type: String },
    note: { type: String },
    updatedAt: { type: Date, default: Date.now },
}, { _id: false });
const shipmentTrackingSchema = new mongoose_1.Schema({
    trackingId: { type: String, required: true, unique: true, uppercase: true, index: true },
    orderId: { type: mongoose_1.Schema.Types.ObjectId, ref: "Order" },
    customerName: { type: String, required: true },
    customerPhone: { type: String, required: true },
    destinationAddress: { type: String, required: true },
    currentStatus: {
        type: String,
        enum: Object.values(tracking_interface_1.ShipmentStatus),
        default: tracking_interface_1.ShipmentStatus.ORDER_PLACED,
    },
    estimatedDeliveryDate: { type: Date },
    carrierName: { type: String, default: "SolveX Logistics Fleet" },
    driverContact: { type: String },
    updatesHistory: [statusUpdateSchema],
}, { timestamps: true });
exports.ShipmentTracking = (0, mongoose_1.model)("ShipmentTracking", shipmentTrackingSchema);
