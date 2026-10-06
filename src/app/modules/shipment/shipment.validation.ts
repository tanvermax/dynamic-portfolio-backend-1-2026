import z from "zod";
import {
  ShipmentStatus,
  ShipmentPriority,
} from "./shipment.interface";

// ============================================
// Create Shipment
// ============================================
export const createShipmentZodSchema = z.object({
  body: z.object({
    orderId: z.string().min(1, "Order ID is required"),

    customer: z.object({
      name: z.string().min(2),
      email: z.string().email(),
      phone: z.string().min(10),
    }),

    shippingAddress: z.object({
      label: z.string().optional(),
      address: z.string().min(5),
      city: z.string().min(2),
      zone: z.string().optional(),
      country: z.string().optional(),
      zipCode: z.string().optional(),
      phone: z.string().optional(),
      contactPerson: z.string().optional(),
    }),

    items: z
      .array(
        z.object({
          productId: z.string().optional(),
          productName: z.string().min(1),
          sku: z.string().optional(),
          quantity: z.number().min(1),
        })
      )
      .optional(),

    carrierName: z.string().optional(),
    carrierContact: z.string().optional(),
    serviceType: z.string().optional(),
    driverName: z.string().optional(),
    driverContact: z.string().optional(),
    vehicleNumber: z.string().optional(),

    packageInfo: z.object({
      packageType: z.string().min(1),
      weight: z.number().min(0.01),
      weightUnit: z.enum(["kg", "lbs"]).default("kg"),
      dimensions: z.object({
        length: z.number().min(0).default(0),
        width: z.number().min(0).default(0),
        height: z.number().min(0).default(0),
        unit: z.enum(["cm", "in"]).default("cm"),
      }),
      declaredValue: z.number().min(0).optional(),
      insurance: z.boolean().default(false),
      insuranceValue: z.number().min(0).optional(),
    }),

    priority: z.nativeEnum(ShipmentPriority).default(ShipmentPriority.STANDARD),
    estimatedDeliveryDate: z.string().optional(),
    specialInstructions: z.string().optional(),
    adminNote: z.string().optional(),
  }),
});

// ============================================
// Update Status (Admin)
// ============================================
export const updateShipmentStatusZodSchema = z.object({
  body: z.object({
    status: z.nativeEnum(ShipmentStatus),
    location: z.string().optional(),
    note: z.string().optional(),
  }),
});

// ============================================
// Update Shipment (limited fields)
// ============================================
export const updateShipmentZodSchema = z.object({
  body: z.object({
    carrierName: z.string().optional(),
    carrierContact: z.string().optional(),
    driverName: z.string().optional(),
    driverContact: z.string().optional(),
    vehicleNumber: z.string().optional(),
    priority: z.nativeEnum(ShipmentPriority).optional(),
    estimatedDeliveryDate: z.string().optional(),
    specialInstructions: z.string().optional(),
    adminNote: z.string().optional(),
  }),
});