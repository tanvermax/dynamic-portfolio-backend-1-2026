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
exports.shipmentService = void 0;
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const mongoose_1 = require("mongoose");
const AppError_1 = __importDefault(require("../../errorHelper/AppError"));
const order_model_1 = require("../order/order.model");
const shipment_interface_1 = require("./shipment.interface");
const shipment_model_1 = require("./shipment.model");
const shipment_constant_1 = require("./shipment.constant");
// ============================================
// 📝 CREATE SHIPMENT (Admin)
// ============================================
const createShipment = (payload, createdBy, createdByName) => __awaiter(void 0, void 0, void 0, function* () {
    if (!payload.orderId) {
        throw new AppError_1.default(http_status_codes_1.default.BAD_REQUEST, "Order ID is required");
    }
    // 🔥 Verify order exists
    const order = yield order_model_1.Order.findById(payload.orderId);
    if (!order) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Order not found");
    }
    if (order.isDeleted) {
        throw new AppError_1.default(http_status_codes_1.default.BAD_REQUEST, "Cannot create shipment for deleted order");
    }
    // Prevent duplicate shipment for same order (optional — can allow multiple)
    const existing = yield shipment_model_1.Shipment.findOne({
        orderId: payload.orderId,
        isDeleted: false,
    });
    if (existing) {
        throw new AppError_1.default(http_status_codes_1.default.BAD_REQUEST, `Shipment already exists for this order (Tracking: ${existing.trackingId})`);
    }
    const shipmentPayload = Object.assign(Object.assign({}, payload), { orderId: new mongoose_1.Types.ObjectId(payload.orderId), orderNumber: order.orderNumber, userId: order.userId, currentStatus: shipment_interface_1.ShipmentStatus.PENDING, statusHistory: [
            {
                status: shipment_interface_1.ShipmentStatus.PENDING,
                location: "SolveX Central Warehouse",
                note: "Shipment created",
                updatedAt: new Date(),
                updatedBy: createdBy ? new mongoose_1.Types.ObjectId(createdBy) : undefined,
                updatedByName: createdByName,
            },
        ], createdBy: createdBy ? new mongoose_1.Types.ObjectId(createdBy) : undefined });
    const shipment = yield shipment_model_1.Shipment.create(shipmentPayload);
    // 🔥 Update order status → SHIPPED
    if (order.orderStatus !== "SHIPPED" &&
        order.orderStatus !== "IN_TRANSIT") {
        order.orderStatus = "SHIPPED";
        order.shipmentTrackingIds = order.shipmentTrackingIds || [];
        order.shipmentTrackingIds.push(shipment.trackingId);
        order.statusHistory.push({
            status: "SHIPPED",
            note: `Shipment created: ${shipment.trackingId}`,
            timestamp: new Date(),
        });
        yield order.save();
    }
    return shipment;
});
// ============================================
// 📋 GET ALL SHIPMENTS (Admin)
// ============================================
const getAllShipments = (...args_1) => __awaiter(void 0, [...args_1], void 0, function* (query = {}) {
    const { status, priority, search, startDate, endDate, page = 1, limit = 20, } = query;
    const filter = { isDeleted: false };
    if (status)
        filter.currentStatus = status;
    if (priority)
        filter.priority = priority;
    if (search) {
        filter.$or = [
            { trackingId: { $regex: search, $options: "i" } },
            { orderNumber: { $regex: search, $options: "i" } },
            { "customer.name": { $regex: search, $options: "i" } },
            { "customer.email": { $regex: search, $options: "i" } },
            { "customer.phone": { $regex: search, $options: "i" } },
        ];
    }
    if (startDate || endDate) {
        filter.createdAt = {};
        if (startDate)
            filter.createdAt.$gte = new Date(startDate);
        if (endDate)
            filter.createdAt.$lte = new Date(endDate);
    }
    const skip = (Number(page) - 1) * Number(limit);
    const [shipments, total] = yield Promise.all([
        shipment_model_1.Shipment.find(filter)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(Number(limit))
            .populate("orderId", "orderNumber grandTotal")
            .populate("userId", "name email"),
        shipment_model_1.Shipment.countDocuments(filter),
    ]);
    return {
        meta: {
            page: Number(page),
            limit: Number(limit),
            total,
            totalPage: Math.ceil(total / Number(limit)),
        },
        data: shipments,
    };
});
// ============================================
// 🔍 GET BY TRACKING ID (Public + Admin)
// ============================================
const getByTrackingId = (trackingId) => __awaiter(void 0, void 0, void 0, function* () {
    const shipment = yield shipment_model_1.Shipment.findOne({
        trackingId: trackingId.toUpperCase(),
        isDeleted: false,
    })
        .populate("orderId", "orderNumber items grandTotal")
        .populate("userId", "name email");
    if (!shipment) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Shipment not found");
    }
    return shipment;
});
// ============================================
// 🔍 GET BY ID
// ============================================
const getById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const shipment = yield shipment_model_1.Shipment.findById(id)
        .populate("orderId", "orderNumber items grandTotal")
        .populate("userId", "name email phone");
    if (!shipment) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Shipment not found");
    }
    return shipment;
});
// ============================================
// 🔥 UPDATE STATUS (Admin) — with transition rules
// ============================================
const updateShipmentStatus = (id, payload, updatedBy, updatedByName) => __awaiter(void 0, void 0, void 0, function* () {
    const shipment = yield shipment_model_1.Shipment.findById(id);
    if (!shipment) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Shipment not found");
    }
    const currentStatus = shipment.currentStatus;
    const newStatus = payload.status;
    // 🔥 Transition validation
    const allowed = shipment_constant_1.AllowedShipmentTransitions[currentStatus] || [];
    if (!allowed.includes(newStatus)) {
        throw new AppError_1.default(http_status_codes_1.default.BAD_REQUEST, `Cannot transition from ${currentStatus} to ${newStatus}`);
    }
    shipment.currentStatus = newStatus;
    shipment.statusHistory.push({
        status: newStatus,
        location: payload.location || "In Transit Facility",
        note: payload.note || `Status changed to ${newStatus}`,
        updatedAt: new Date(),
        updatedBy: updatedBy ? new mongoose_1.Types.ObjectId(updatedBy) : undefined,
        updatedByName,
    });
    // Timeline markers
    if (newStatus === shipment_interface_1.ShipmentStatus.PICKED_UP) {
        shipment.dispatchedAt = new Date();
    }
    if (newStatus === shipment_interface_1.ShipmentStatus.DELIVERED) {
        shipment.actualDeliveryDate = new Date();
    }
    shipment.updatedBy = updatedBy ? new mongoose_1.Types.ObjectId(updatedBy) : undefined;
    yield shipment.save();
    // 🔥 Sync with order if delivered
    if (newStatus === shipment_interface_1.ShipmentStatus.DELIVERED) {
        yield order_model_1.Order.findByIdAndUpdate(shipment.orderId, {
            orderStatus: "DELIVERED",
            actualDeliveryDate: new Date(),
            $push: {
                statusHistory: {
                    status: "DELIVERED",
                    note: `Shipment ${shipment.trackingId} delivered`,
                    timestamp: new Date(),
                },
            },
        });
    }
    if (newStatus === shipment_interface_1.ShipmentStatus.CANCELLED || newStatus === shipment_interface_1.ShipmentStatus.RETURNED) {
        yield order_model_1.Order.findByIdAndUpdate(shipment.orderId, {
            $push: {
                statusHistory: {
                    status: newStatus,
                    note: `Shipment ${shipment.trackingId}: ${newStatus}`,
                    timestamp: new Date(),
                },
            },
        });
    }
    return shipment;
});
// ============================================
// ✏️ UPDATE SHIPMENT (limited fields)
// ============================================
const updateShipment = (id, payload, updatedBy) => __awaiter(void 0, void 0, void 0, function* () {
    const allowed = [
        "carrierName",
        "carrierContact",
        "driverName",
        "driverContact",
        "vehicleNumber",
        "priority",
        "estimatedDeliveryDate",
        "specialInstructions",
        "adminNote",
        "serviceType",
    ];
    const update = {};
    for (const key of allowed) {
        if (payload[key] !== undefined) {
            update[key] = payload[key];
        }
    }
    update.updatedBy = updatedBy ? new mongoose_1.Types.ObjectId(updatedBy) : undefined;
    const shipment = yield shipment_model_1.Shipment.findByIdAndUpdate(id, update, {
        new: true,
        runValidators: true,
    });
    if (!shipment) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Shipment not found");
    }
    return shipment;
});
// ============================================
// 🗑️ SOFT DELETE
// ============================================
const deleteShipment = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const shipment = yield shipment_model_1.Shipment.findByIdAndUpdate(id, { isDeleted: true }, { new: true });
    if (!shipment) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Shipment not found");
    }
    return shipment;
});
// ============================================
// 📊 SHIPMENT STATS
// ============================================
const getShipmentStats = () => __awaiter(void 0, void 0, void 0, function* () {
    const [total, pending, pickedUp, inTransit, outForDelivery, delivered, returned, cancelled] = yield Promise.all([
        shipment_model_1.Shipment.countDocuments({ isDeleted: false }),
        shipment_model_1.Shipment.countDocuments({ currentStatus: shipment_interface_1.ShipmentStatus.PENDING, isDeleted: false }),
        shipment_model_1.Shipment.countDocuments({ currentStatus: shipment_interface_1.ShipmentStatus.PICKED_UP, isDeleted: false }),
        shipment_model_1.Shipment.countDocuments({ currentStatus: shipment_interface_1.ShipmentStatus.IN_TRANSIT, isDeleted: false }),
        shipment_model_1.Shipment.countDocuments({ currentStatus: shipment_interface_1.ShipmentStatus.OUT_FOR_DELIVERY, isDeleted: false }),
        shipment_model_1.Shipment.countDocuments({ currentStatus: shipment_interface_1.ShipmentStatus.DELIVERED, isDeleted: false }),
        shipment_model_1.Shipment.countDocuments({ currentStatus: shipment_interface_1.ShipmentStatus.RETURNED, isDeleted: false }),
        shipment_model_1.Shipment.countDocuments({ currentStatus: shipment_interface_1.ShipmentStatus.CANCELLED, isDeleted: false }),
    ]);
    return {
        total,
        pending,
        pickedUp,
        inTransit,
        outForDelivery,
        delivered,
        returned,
        cancelled,
        deliveryRate: total > 0 ? Math.round((delivered / total) * 100) : 0,
    };
});
exports.shipmentService = {
    createShipment,
    getAllShipments,
    getByTrackingId,
    getById,
    updateShipmentStatus,
    updateShipment,
    deleteShipment,
    getShipmentStats,
};
