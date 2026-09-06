import { Schema, model } from "mongoose";
import { IShipmentTracking, ShipmentStatus } from "./tracking.interface";

const statusUpdateSchema = new Schema(
  {
    status: { type: String, enum: Object.values(ShipmentStatus), required: true },
    location: { type: String },
    note: { type: String },
    updatedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const shipmentTrackingSchema = new Schema<IShipmentTracking>(
  {
    trackingId: { type: String, required: true, unique: true, uppercase: true, index: true },
    orderId: { type: Schema.Types.ObjectId, ref: "Order" },
    customerName: { type: String, required: true },
    customerPhone: { type: String, required: true },
    destinationAddress: { type: String, required: true },
    currentStatus: {
      type: String,
      enum: Object.values(ShipmentStatus),
      default: ShipmentStatus.ORDER_PLACED,
    },
    estimatedDeliveryDate: { type: Date },
    carrierName: { type: String, default: "SolveX Logistics Fleet" },
    driverContact: { type: String },
    updatesHistory: [statusUpdateSchema],
  },
  { timestamps: true }
);

export const ShipmentTracking = model<IShipmentTracking>("ShipmentTracking", shipmentTrackingSchema);