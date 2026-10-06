"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DIMENSION_UNITS = exports.WEIGHT_UNITS = exports.PACKAGE_TYPES = exports.AllowedShipmentTransitions = exports.ShipmentPriorityOptions = exports.ShipmentStatusOptions = void 0;
const shipment_interface_1 = require("./shipment.interface");
exports.ShipmentStatusOptions = [
    { value: shipment_interface_1.ShipmentStatus.PENDING, label: "Pending" },
    { value: shipment_interface_1.ShipmentStatus.PICKED_UP, label: "Picked Up" },
    { value: shipment_interface_1.ShipmentStatus.IN_TRANSIT, label: "In Transit" },
    { value: shipment_interface_1.ShipmentStatus.OUT_FOR_DELIVERY, label: "Out for Delivery" },
    { value: shipment_interface_1.ShipmentStatus.DELIVERED, label: "Delivered" },
    { value: shipment_interface_1.ShipmentStatus.RETURNED, label: "Returned" },
    { value: shipment_interface_1.ShipmentStatus.CANCELLED, label: "Cancelled" },
];
exports.ShipmentPriorityOptions = [
    { value: shipment_interface_1.ShipmentPriority.STANDARD, label: "Standard" },
    { value: shipment_interface_1.ShipmentPriority.HIGH, label: "High" },
    { value: shipment_interface_1.ShipmentPriority.URGENT, label: "Urgent" },
];
// 🔥 Status transition rules
exports.AllowedShipmentTransitions = {
    [shipment_interface_1.ShipmentStatus.PENDING]: [
        shipment_interface_1.ShipmentStatus.PICKED_UP,
        shipment_interface_1.ShipmentStatus.CANCELLED,
    ],
    [shipment_interface_1.ShipmentStatus.PICKED_UP]: [
        shipment_interface_1.ShipmentStatus.IN_TRANSIT,
        shipment_interface_1.ShipmentStatus.CANCELLED,
    ],
    [shipment_interface_1.ShipmentStatus.IN_TRANSIT]: [
        shipment_interface_1.ShipmentStatus.OUT_FOR_DELIVERY,
        shipment_interface_1.ShipmentStatus.RETURNED,
    ],
    [shipment_interface_1.ShipmentStatus.OUT_FOR_DELIVERY]: [
        shipment_interface_1.ShipmentStatus.DELIVERED,
        shipment_interface_1.ShipmentStatus.RETURNED,
    ],
    [shipment_interface_1.ShipmentStatus.DELIVERED]: [
        shipment_interface_1.ShipmentStatus.RETURNED,
    ],
    [shipment_interface_1.ShipmentStatus.RETURNED]: [],
    [shipment_interface_1.ShipmentStatus.CANCELLED]: [],
};
exports.PACKAGE_TYPES = [
    "Box",
    "Crate",
    "Pallet",
    "Tube",
    "Envelope",
    "Bag",
    "Drum",
    "Other",
];
exports.WEIGHT_UNITS = ["kg", "lbs"];
exports.DIMENSION_UNITS = ["cm", "in"];
