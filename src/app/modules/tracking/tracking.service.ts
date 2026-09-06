import httpStatus from "http-status-codes";
import AppError from "../../errorHelper/AppError";
import { IShipmentTracking, ShipmentStatus } from "./tracking.interface";
import { ShipmentTracking } from "./tracking.model";
import crypto from "crypto";

const generateTrackingId = () => {
  return `TRK-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
};

const createShipment = async (payload: Partial<IShipmentTracking>) => {
  const trackingId = generateTrackingId();
  const initialStatus = ShipmentStatus.ORDER_PLACED;

  const shipmentData = {
    ...payload,
    trackingId,
    currentStatus: initialStatus,
    updatesHistory: [
      {
        status: initialStatus,
        location: "SolveX Central Warehouse",
        note: "Shipment request created by Admin",
        updatedAt: new Date(),
      },
    ],
  };

  const result = await ShipmentTracking.create(shipmentData);
  return result;
};

const getShipmentByTrackingId = async (trackingId: string) => {
  const shipment = await ShipmentTracking.findOne({ trackingId: trackingId.toUpperCase() });
  if (!shipment) {
    throw new AppError(httpStatus.NOT_FOUND, "No shipment found with this Tracking ID");
  }
  return shipment;
};

const updateShipmentStatus = async (
  trackingId: string,
  payload: { status: ShipmentStatus; location?: string; note?: string }
) => {
  const shipment = await ShipmentTracking.findOne({ trackingId: trackingId.toUpperCase() });
  if (!shipment) {
    throw new AppError(httpStatus.NOT_FOUND, "Shipment record not found");
  }

  shipment.currentStatus = payload.status;
  shipment.updatesHistory.push({
    status: payload.status,
    location: payload.location || "In Transit Facility",
    note: payload.note || `Status updated to ${payload.status}`,
    updatedAt: new Date(),
  });

  await shipment.save();
  return shipment;
};

export const trackingService = {
  createShipment,
  getShipmentByTrackingId,
  updateShipmentStatus,
};