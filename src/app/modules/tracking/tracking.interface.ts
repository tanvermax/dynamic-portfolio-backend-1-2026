import { Types } from "mongoose";

export enum ShipmentStatus {
  ORDER_PLACED = "ORDER_PLACED",
  PROCESSING = "PROCESSING",
  PICKED_UP = "PICKED_UP",
  DISPATCHED = "DISPATCHED",
  IN_TRANSIT = "IN_TRANSIT",
  OUT_FOR_DELIVERY = "OUT_FOR_DELIVERY",
  DELIVERED = "DELIVERED",
  CANCELLED = "CANCELLED",
}

export interface IStatusUpdate {
  status: ShipmentStatus;
  location?: string;
  note?: string;
  updatedAt: Date;
}

export interface IShipmentTracking {
  _id?: Types.ObjectId;
  trackingId: string; // e.g. TRK-982A-3F91
  orderId?: Types.ObjectId;
  customerName: string;
  customerPhone: string;
  destinationAddress: string;
  currentStatus: ShipmentStatus;
  estimatedDeliveryDate?: Date;
  carrierName?: string;
  driverContact?: string;
  updatesHistory: IStatusUpdate[];
  createdAt?: Date;
  updatedAt?: Date;
}