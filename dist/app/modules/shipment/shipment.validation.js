"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateShipmentZodSchema = exports.updateShipmentStatusZodSchema = exports.createShipmentZodSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const shipment_interface_1 = require("./shipment.interface");
// ============================================
// Create Shipment
// ============================================
exports.createShipmentZodSchema = zod_1.default.object({
    body: zod_1.default.object({
        orderId: zod_1.default.string().min(1, "Order ID is required"),
        customer: zod_1.default.object({
            name: zod_1.default.string().min(2),
            email: zod_1.default.string().email(),
            phone: zod_1.default.string().min(10),
        }),
        shippingAddress: zod_1.default.object({
            label: zod_1.default.string().optional(),
            address: zod_1.default.string().min(5),
            city: zod_1.default.string().min(2),
            zone: zod_1.default.string().optional(),
            country: zod_1.default.string().optional(),
            zipCode: zod_1.default.string().optional(),
            phone: zod_1.default.string().optional(),
            contactPerson: zod_1.default.string().optional(),
        }),
        items: zod_1.default
            .array(zod_1.default.object({
            productId: zod_1.default.string().optional(),
            productName: zod_1.default.string().min(1),
            sku: zod_1.default.string().optional(),
            quantity: zod_1.default.number().min(1),
        }))
            .optional(),
        carrierName: zod_1.default.string().optional(),
        carrierContact: zod_1.default.string().optional(),
        serviceType: zod_1.default.string().optional(),
        driverName: zod_1.default.string().optional(),
        driverContact: zod_1.default.string().optional(),
        vehicleNumber: zod_1.default.string().optional(),
        packageInfo: zod_1.default.object({
            packageType: zod_1.default.string().min(1),
            weight: zod_1.default.number().min(0.01),
            weightUnit: zod_1.default.enum(["kg", "lbs"]).default("kg"),
            dimensions: zod_1.default.object({
                length: zod_1.default.number().min(0).default(0),
                width: zod_1.default.number().min(0).default(0),
                height: zod_1.default.number().min(0).default(0),
                unit: zod_1.default.enum(["cm", "in"]).default("cm"),
            }),
            declaredValue: zod_1.default.number().min(0).optional(),
            insurance: zod_1.default.boolean().default(false),
            insuranceValue: zod_1.default.number().min(0).optional(),
        }),
        priority: zod_1.default.nativeEnum(shipment_interface_1.ShipmentPriority).default(shipment_interface_1.ShipmentPriority.STANDARD),
        estimatedDeliveryDate: zod_1.default.string().optional(),
        specialInstructions: zod_1.default.string().optional(),
        adminNote: zod_1.default.string().optional(),
    }),
});
// ============================================
// Update Status (Admin)
// ============================================
exports.updateShipmentStatusZodSchema = zod_1.default.object({
    body: zod_1.default.object({
        status: zod_1.default.nativeEnum(shipment_interface_1.ShipmentStatus),
        location: zod_1.default.string().optional(),
        note: zod_1.default.string().optional(),
    }),
});
// ============================================
// Update Shipment (limited fields)
// ============================================
exports.updateShipmentZodSchema = zod_1.default.object({
    body: zod_1.default.object({
        carrierName: zod_1.default.string().optional(),
        carrierContact: zod_1.default.string().optional(),
        driverName: zod_1.default.string().optional(),
        driverContact: zod_1.default.string().optional(),
        vehicleNumber: zod_1.default.string().optional(),
        priority: zod_1.default.nativeEnum(shipment_interface_1.ShipmentPriority).optional(),
        estimatedDeliveryDate: zod_1.default.string().optional(),
        specialInstructions: zod_1.default.string().optional(),
        adminNote: zod_1.default.string().optional(),
    }),
});
