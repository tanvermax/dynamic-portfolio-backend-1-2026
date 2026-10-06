import { Types } from "mongoose";

// ============================================
// 🚚 SHIPMENT STATUS
// ============================================
export enum ShipmentStatus {
  PENDING = "PENDING",
  PICKED_UP = "PICKED_UP",
  IN_TRANSIT = "IN_TRANSIT",
  OUT_FOR_DELIVERY = "OUT_FOR_DELIVERY",
  DELIVERED = "DELIVERED",
  RETURNED = "RETURNED",
  CANCELLED = "CANCELLED",
}

export enum ShipmentPriority {
  STANDARD = "STANDARD",
  HIGH = "HIGH",
  URGENT = "URGENT",
}

// ============================================
// 📍 SHIPPING ADDRESS SNAPSHOT
// ============================================
export interface IShippingAddress {
  label?: string;
  address: string;
  city: string;
  zone?: string;
  country?: string;
  zipCode?: string;
  phone?: string;
  contactPerson?: string;
}

// ============================================
// 📦 PACKAGE INFO
// ============================================
export interface IPackageDimensions {
  length: number;
  width: number;
  height: number;
  unit: "cm" | "in";
}

export interface IPackage {
  packageType: string;      // Box, Crate, Pallet
  weight: number;
  weightUnit: "kg" | "lbs";
  dimensions: IPackageDimensions;
  declaredValue?: number;
  insurance?: boolean;
  insuranceValue?: number;
}

// ============================================
// 📝 STATUS HISTORY ENTRY
// ============================================
export interface IStatusEntry {
  status: ShipmentStatus;
  location?: string;
  note?: string;
  updatedAt: Date;
  updatedBy?: Types.ObjectId;
  updatedByName?: string;
}

// ============================================
// 🚛 SHIPMENT
// ============================================
export interface IShipment {
  _id?: Types.ObjectId;

  // Identity
  trackingId: string;              // TRK-2025-000123
  orderId: Types.ObjectId;         // 🔥 Link to Order (must!)
  orderNumber: string;             // Order number snapshot
  userId?: Types.ObjectId;         // Customer

  // Customer snapshot
  customer: {
    name: string;
    email: string;
    phone: string;
  };

  // Addresses
  shippingAddress: IShippingAddress;

  // Items snapshot
  items: {
    productId?: Types.ObjectId;
    productName: string;
    sku?: string;
    quantity: number;
  }[];

  // Carrier / logistics
  carrierName?: string;
  carrierContact?: string;
  serviceType?: string;
  driverName?: string;
  driverContact?: string;
  vehicleNumber?: string;

  // Package
  packageInfo: IPackage;

  // Status
  currentStatus: ShipmentStatus;
  priority: ShipmentPriority;
  statusHistory: IStatusEntry[];

  // Timeline
  estimatedDeliveryDate?: Date;
  actualDeliveryDate?: Date;
  dispatchedAt?: Date;

  // Notes
  specialInstructions?: string;
  adminNote?: string;

  // Audit
  createdBy?: Types.ObjectId;
  updatedBy?: Types.ObjectId;
  isDeleted: boolean;

  createdAt?: Date;
  updatedAt?: Date;
}