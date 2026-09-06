"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.trackingService = void 0;
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const AppError_1 = __importDefault(require("../../errorHelper/AppError"));
const tracking_interface_1 = require("./tracking.interface");
const tracking_model_1 = require("./tracking.model");
const crypto_1 = __importDefault(require("crypto"));
const generateTrackingId = () => {
    return `TRK-${crypto_1.default.randomBytes(3).toString("hex").toUpperCase()}`;
};
const createShipment = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const trackingId = generateTrackingId();
    const initialStatus = tracking_interface_1.ShipmentStatus.ORDER_PLACED;
    const shipmentData = Object.assign(Object.assign({}, payload), { trackingId, currentStatus: initialStatus, updatesHistory: [
            {
                status: initialStatus,
                location: "SolveX Central Warehouse",
                note: "Shipment request created by Admin",
                updatedAt: new Date(),
            },
        ] });
    const result = yield tracking_model_1.ShipmentTracking.create(shipmentData);
    return result;
});
const getShipmentByTrackingId = (trackingId) => __awaiter(void 0, void 0, void 0, function* () {
    const shipment = yield tracking_model_1.ShipmentTracking.findOne({ trackingId: trackingId.toUpperCase() });
    if (!shipment) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "No shipment found with this Tracking ID");
    }
    return shipment;
});
const updateShipmentStatus = (trackingId, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const shipment = yield tracking_model_1.ShipmentTracking.findOne({ trackingId: trackingId.toUpperCase() });
    if (!shipment) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Shipment record not found");
    }
    shipment.currentStatus = payload.status;
    shipment.updatesHistory.push({
        status: payload.status,
        location: payload.location || "In Transit Facility",
        note: payload.note || `Status updated to ${payload.status}`,
        updatedAt: new Date(),
    });
    yield shipment.save();
    return shipment;
});
exports.trackingService = {
    createShipment,
    getShipmentByTrackingId,
    updateShipmentStatus,
};
