import z from "zod";
import { ShipmentStatus } from "./tracking.interface";

export const createShipmentZodSchema = z.object({
  customerName: z.string({ message: "Customer name is required" }),
  customerPhone: z.string({ message: "Customer phone is required" }),
  destinationAddress: z.string({ message: "Destination address is required" }),
  carrierName: z.string().optional(),
  driverContact: z.string().optional(),
  estimatedDeliveryDate: z.string().optional(),
});

export const updateShipmentStatusZodSchema = z.object({
  status: z.nativeEnum(ShipmentStatus, { message: "Invalid shipment status" }),
  location: z.string().optional(),
  note: z.string().optional(),
});