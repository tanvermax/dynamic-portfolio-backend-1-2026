"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateShipmentStatusZodSchema = exports.createShipmentZodSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const tracking_interface_1 = require("./tracking.interface");
exports.createShipmentZodSchema = zod_1.default.object({
    customerName: zod_1.default.string({ message: "Customer name is required" }),
    customerPhone: zod_1.default.string({ message: "Customer phone is required" }),
    destinationAddress: zod_1.default.string({ message: "Destination address is required" }),
    carrierName: zod_1.default.string().optional(),
    driverContact: zod_1.default.string().optional(),
    estimatedDeliveryDate: zod_1.default.string().optional(),
});
exports.updateShipmentStatusZodSchema = zod_1.default.object({
    status: zod_1.default.nativeEnum(tracking_interface_1.ShipmentStatus, { message: "Invalid shipment status" }),
    location: zod_1.default.string().optional(),
    note: zod_1.default.string().optional(),
});
