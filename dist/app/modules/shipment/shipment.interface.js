"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShipmentPriority = exports.ShipmentStatus = void 0;
// ============================================
// 🚚 SHIPMENT STATUS
// ============================================
var ShipmentStatus;
(function (ShipmentStatus) {
    ShipmentStatus["PENDING"] = "PENDING";
    ShipmentStatus["PICKED_UP"] = "PICKED_UP";
    ShipmentStatus["IN_TRANSIT"] = "IN_TRANSIT";
    ShipmentStatus["OUT_FOR_DELIVERY"] = "OUT_FOR_DELIVERY";
    ShipmentStatus["DELIVERED"] = "DELIVERED";
    ShipmentStatus["RETURNED"] = "RETURNED";
    ShipmentStatus["CANCELLED"] = "CANCELLED";
})(ShipmentStatus || (exports.ShipmentStatus = ShipmentStatus = {}));
var ShipmentPriority;
(function (ShipmentPriority) {
    ShipmentPriority["STANDARD"] = "STANDARD";
    ShipmentPriority["HIGH"] = "HIGH";
    ShipmentPriority["URGENT"] = "URGENT";
})(ShipmentPriority || (exports.ShipmentPriority = ShipmentPriority = {}));
