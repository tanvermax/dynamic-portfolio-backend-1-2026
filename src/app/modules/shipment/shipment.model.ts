import { Schema, model, Model } from "mongoose";
import {
  IShipment,
  ShipmentStatus,
  ShipmentPriority,
} from "./shipment.interface";

// ============================================
// Sub-schemas
// ============================================
const shippingAddressSchema = new Schema(
  {
    label: { type: String },
    address: { type: String, required: true },
    city: { type: String, required: true },
    zone: { type: String },
    country: { type: String, default: "Bangladesh" },
    zipCode: { type: String },
    phone: { type: String },
    contactPerson: { type: String },
  },
  { _id: false }
);

const shipmentItemSchema = new Schema(
  {
    productId: { type: Schema.Types.ObjectId, ref: "Product" },
    productName: { type: String, required: true },
    sku: { type: String },
    quantity: { type: Number, required: true, min: 1 },
  },
  { _id: false }
);

const packageDimensionsSchema = new Schema(
  {
    length: { type: Number, default: 0, min: 0 },
    width: { type: Number, default: 0, min: 0 },
    height: { type: Number, default: 0, min: 0 },
    unit: { type: String, enum: ["cm", "in"], default: "cm" },
  },
  { _id: false }
);

const packageSchema = new Schema(
  {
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
  },
  { _id: false }
);

const statusEntrySchema = new Schema(
  {
    status: {
      type: String,
      enum: Object.values(ShipmentStatus),
      required: true,
    },
    location: { type: String },
    note: { type: String },
    updatedAt: { type: Date, default: Date.now },
    updatedBy: { type: Schema.Types.ObjectId, ref: "User" },
    updatedByName: { type: String },
  },
  { _id: false }
);

const customerSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
  },
  { _id: false }
);

// ============================================
// Main Schema
// ============================================
const shipmentSchema = new Schema<IShipment>(
  {
    trackingId: {
      type: String,
      required: true,
      unique: true,
      index: true,
      uppercase: true,
    },

    orderId: {
      type: Schema.Types.ObjectId,
      ref: "Order",
      required: true,
      index: true,
    },
    orderNumber: { type: String, required: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", index: true },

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
      enum: Object.values(ShipmentStatus),
      default: ShipmentStatus.PENDING,
      index: true,
    },
    priority: {
      type: String,
      enum: Object.values(ShipmentPriority),
      default: ShipmentPriority.STANDARD,
    },
    statusHistory: { type: [statusEntrySchema], default: [] },

    estimatedDeliveryDate: { type: Date },
    actualDeliveryDate: { type: Date },
    dispatchedAt: { type: Date },

    specialInstructions: { type: String },
    adminNote: { type: String },

    createdBy: { type: Schema.Types.ObjectId, ref: "User" },
    updatedBy: { type: Schema.Types.ObjectId, ref: "User" },
    isDeleted: { type: Boolean, default: false, index: true },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// ============================================
// Indexes
// ============================================
shipmentSchema.index({ createdAt: -1 });
shipmentSchema.index({ currentStatus: 1, isDeleted: 1 });
shipmentSchema.index({ "customer.email": 1 });

// ============================================
// Auto-generate Tracking ID: TRK-YYYY-NNNNNN
// ============================================
shipmentSchema.pre("validate", async function (next) {
  if (this.trackingId) return next();

  const year = new Date().getFullYear();
  const prefix = `TRK-${year}-`;

  const ShipmentModel = this.constructor as Model<IShipment>;

  const last = await ShipmentModel.findOne({
    trackingId: { $regex: `^${prefix}` },
  })
    .sort({ trackingId: -1 })
    .select("trackingId")
    .lean<{ trackingId: string } | null>();

  let nextSeq = 1;
  if (last?.trackingId) {
    const parts = last.trackingId.split("-");
    const lastSeq = parseInt(parts[2], 10);
    if (!isNaN(lastSeq)) nextSeq = lastSeq + 1;
  }

  this.trackingId = `${prefix}${String(nextSeq).padStart(6, "0")}`;
  next();
});

export const Shipment = model<IShipment>("Shipment", shipmentSchema);