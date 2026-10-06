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
exports.orderService = void 0;
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const mongoose_1 = require("mongoose");
const AppError_1 = __importDefault(require("../../errorHelper/AppError"));
const product_model_1 = require("../product/product.model");
const order_interface_1 = require("./order.interface");
const order_model_1 = require("./order.model");
const order_constant_1 = require("./order.constant");
// ============================================
// 📝 CREATE ORDER
// ============================================
const createOrder = (payload, createdBy) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c;
    if (!payload.items || payload.items.length === 0) {
        throw new AppError_1.default(http_status_codes_1.default.BAD_REQUEST, "Order must have items");
    }
    // 🔥 Validate products exist + price integrity
    const enrichedItems = [];
    for (const item of payload.items) {
        const product = yield product_model_1.Product.findById(item.productId);
        if (!product) {
            throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, `Product not found: ${item.productName}`);
        }
        // Use product snapshot from DB (trust DB, not client)
        const unitPrice = product.discountPrice || product.price;
        const total = (unitPrice - (item.discount || 0)) * item.quantity;
        enrichedItems.push({
            productId: product._id,
            productName: product.name,
            productSku: product.sku,
            productImage: (_a = product.images) === null || _a === void 0 ? void 0 : _a[0],
            quantity: item.quantity,
            unit: item.unit || product.unit || "pcs",
            unitPrice,
            discount: item.discount || 0,
            taxRate: (_c = (_b = item.taxRate) !== null && _b !== void 0 ? _b : product.taxRate) !== null && _c !== void 0 ? _c : 0,
            total,
        });
    }
    // ============================================
    // 🔥 CALCULATE TOTALS — এটা যোগ করুন
    // ============================================
    let subtotal = 0;
    let taxAmount = 0;
    for (const item of enrichedItems) {
        const lineTotal = (item.unitPrice - (item.discount || 0)) * item.quantity;
        subtotal += lineTotal;
        if (item.taxRate) {
            taxAmount += (lineTotal * item.taxRate) / 100;
        }
    }
    const shippingCost = payload.shippingCost || 0;
    const discountAmount = payload.discountAmount || 0;
    const grandTotal = subtotal + taxAmount + shippingCost - discountAmount;
    console.log("🔥 Calculated:", { subtotal, taxAmount, grandTotal });
    const orderPayload = Object.assign(Object.assign({}, payload), { items: enrichedItems, 
        // 🔥 Pricing — এই লাইনগুলো যোগ করুন
        subtotal,
        taxAmount,
        shippingCost,
        discountAmount,
        grandTotal, 
        // Status
        orderStatus: order_interface_1.OrderStatus.PENDING, paymentStatus: order_interface_1.PaymentStatus.UNPAID, 
        // Payment
        paidAmount: 0, dueAmount: grandTotal, payments: [], 
        // Audit
        createdBy: createdBy ? new mongoose_1.Types.ObjectId(createdBy) : undefined, statusHistory: [
            {
                status: order_interface_1.OrderStatus.PENDING,
                changedBy: createdBy ? new mongoose_1.Types.ObjectId(createdBy) : undefined,
                note: "Order created",
                timestamp: new Date(),
            },
        ], 
        // 🔥 Defaults
        attachments: [], shipmentTrackingIds: [], isDeleted: false });
    const order = yield order_model_1.Order.create(orderPayload);
    // 🔥 Decrement stock (optional — or do it when CONFIRMED)
    for (const item of enrichedItems) {
        yield product_model_1.Product.findByIdAndUpdate(item.productId, {
            $inc: { stock: -item.quantity },
        });
    }
    return order;
});
// ============================================
// 📋 GET ALL ORDERS (Admin)
// ============================================
const getAllOrders = (...args_1) => __awaiter(void 0, [...args_1], void 0, function* (query = {}) {
    const { status, paymentStatus, priority, search, startDate, endDate, page = 1, limit = 20, } = query;
    const filter = { isDeleted: false };
    // 🔥 Multiple status support (comma-separated)
    if (status) {
        const statuses = String(status)
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
        filter.orderStatus =
            statuses.length > 1 ? { $in: statuses } : statuses[0];
    }
    if (paymentStatus)
        filter.paymentStatus = paymentStatus;
    if (priority)
        filter.priority = priority;
    if (search) {
        filter.$or = [
            { orderNumber: { $regex: search, $options: "i" } },
            { "companyInfo.companyName": { $regex: search, $options: "i" } },
            { "companyInfo.email": { $regex: search, $options: "i" } },
            { "companyInfo.phone": { $regex: search, $options: "i" } },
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
    const [orders, total] = yield Promise.all([
        order_model_1.Order.find(filter)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(Number(limit))
            .populate("userId", "name email phone companyName")
            .populate("rfqId", "rfqNumber")
            .populate("quotationId", "quotationNumber"),
        order_model_1.Order.countDocuments(filter),
    ]);
    return {
        meta: {
            page: Number(page),
            limit: Number(limit),
            total,
            totalPage: Math.ceil(total / Number(limit)),
        },
        data: orders,
    };
});
// ============================================
// 👤 GET USER'S ORDERS
// ============================================
const getUserOrders = (userId_1, ...args_1) => __awaiter(void 0, [userId_1, ...args_1], void 0, function* (userId, query = {}) {
    const { status, page = 1, limit = 20 } = query;
    const filter = { userId, isDeleted: false };
    if (status)
        filter.orderStatus = status;
    const skip = (Number(page) - 1) * Number(limit);
    const [orders, total] = yield Promise.all([
        order_model_1.Order.find(filter)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(Number(limit)),
        order_model_1.Order.countDocuments(filter),
    ]);
    return {
        meta: {
            page: Number(page),
            limit: Number(limit),
            total,
            totalPage: Math.ceil(total / Number(limit)),
        },
        data: orders,
    };
});
// ============================================
// 🔍 GET ORDER BY ID
// ============================================
const getOrderById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const order = yield order_model_1.Order.findById(id)
        .populate("userId", "name email phone companyName picture")
        .populate("rfqId", "rfqNumber")
        .populate("quotationId", "quotationNumber items total grandTotal");
    if (!order) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Order not found");
    }
    return order;
});
// ============================================
// 🔍 GET BY ORDER NUMBER
// ============================================
const getOrderByNumber = (orderNumber) => __awaiter(void 0, void 0, void 0, function* () {
    const order = yield order_model_1.Order.findOne({ orderNumber: orderNumber.toUpperCase() });
    if (!order) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Order not found");
    }
    return order;
});
// ============================================
// 🔄 UPDATE STATUS (Admin) — with transition rules
// ============================================
const updateOrderStatus = (id, payload, changedBy, changedByName) => __awaiter(void 0, void 0, void 0, function* () {
    const order = yield order_model_1.Order.findById(id);
    if (!order) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Order not found");
    }
    const currentStatus = order.orderStatus;
    const newStatus = payload.status;
    // 🔥 Validate transition
    const allowed = order_constant_1.AllowedStatusTransitions[currentStatus] || [];
    if (!allowed.includes(newStatus)) {
        throw new AppError_1.default(http_status_codes_1.default.BAD_REQUEST, `Cannot transition from ${currentStatus} to ${newStatus}`);
    }
    order.orderStatus = newStatus;
    if (payload.deliveryNote)
        order.deliveryNote = payload.deliveryNote;
    if (newStatus === order_interface_1.OrderStatus.DELIVERED) {
        order.actualDeliveryDate = payload.actualDeliveryDate
            ? new Date(payload.actualDeliveryDate)
            : new Date();
    }
    order.statusHistory.push({
        status: newStatus,
        changedBy: changedBy ? new mongoose_1.Types.ObjectId(changedBy) : undefined,
        changedByName,
        note: payload.note || `Status changed to ${newStatus}`,
        timestamp: new Date(),
    });
    order.updatedBy = changedBy ? new mongoose_1.Types.ObjectId(changedBy) : undefined;
    yield order.save();
    return order;
});
// ============================================
// 💰 RECORD PAYMENT
// ============================================
const recordPayment = (id, payload, receivedBy) => __awaiter(void 0, void 0, void 0, function* () {
    const order = yield order_model_1.Order.findById(id);
    if (!order) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Order not found");
    }
    if (order.paymentStatus === order_interface_1.PaymentStatus.REFUNDED) {
        throw new AppError_1.default(http_status_codes_1.default.BAD_REQUEST, "Cannot record payment on refunded order");
    }
    const newPaid = (order.paidAmount || 0) + payload.amount;
    if (newPaid > order.grandTotal) {
        throw new AppError_1.default(http_status_codes_1.default.BAD_REQUEST, `Payment exceeds grand total. Due: ${order.grandTotal - order.paidAmount}`);
    }
    order.payments.push({
        amount: payload.amount,
        method: payload.method,
        transactionId: payload.transactionId,
        reference: payload.reference,
        note: payload.note,
        paidAt: new Date(),
        receivedBy: receivedBy ? new mongoose_1.Types.ObjectId(receivedBy) : undefined,
    });
    order.paidAmount = newPaid;
    order.dueAmount = Math.max(0, order.grandTotal - newPaid);
    if (newPaid >= order.grandTotal) {
        order.paymentStatus = order_interface_1.PaymentStatus.PAID;
    }
    else if (newPaid > 0) {
        order.paymentStatus = order_interface_1.PaymentStatus.PARTIAL;
    }
    // Auto-complete if delivered + fully paid
    if (order.paymentStatus === order_interface_1.PaymentStatus.PAID &&
        order.orderStatus === order_interface_1.OrderStatus.DELIVERED) {
        order.orderStatus = order_interface_1.OrderStatus.COMPLETED;
        order.statusHistory.push({
            status: order_interface_1.OrderStatus.COMPLETED,
            note: "Auto-completed: Payment received in full",
            timestamp: new Date(),
        });
    }
    yield order.save();
    return order;
});
// ============================================
// 📝 UPDATE ORDER (Admin — limited)
// ============================================
const updateOrder = (id, payload, updatedBy) => __awaiter(void 0, void 0, void 0, function* () {
    const order = yield order_model_1.Order.findById(id);
    if (!order) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Order not found");
    }
    // Only allow safe fields
    const allowed = [
        "adminNote",
        "priority",
        "expectedDeliveryDate",
        "shippingCost",
        "discountAmount",
        "paymentMethod",
        "paymentDueDate",
    ];
    for (const key of allowed) {
        if (payload[key] !== undefined) {
            order[key] = payload[key];
        }
    }
    if (updatedBy)
        order.updatedBy = new mongoose_1.Types.ObjectId(updatedBy);
    yield order.save();
    return order;
});
// ============================================
// 🔗 LINK SHIPMENT
// ============================================
const linkShipment = (orderId, trackingId) => __awaiter(void 0, void 0, void 0, function* () {
    const order = yield order_model_1.Order.findById(orderId);
    if (!order) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Order not found");
    }
    if (!order.shipmentTrackingIds)
        order.shipmentTrackingIds = [];
    if (!order.shipmentTrackingIds.includes(trackingId)) {
        order.shipmentTrackingIds.push(trackingId);
    }
    // Auto-update status if not already shipped
    if (order.orderStatus === order_interface_1.OrderStatus.READY_TO_SHIP ||
        order.orderStatus === order_interface_1.OrderStatus.CONFIRMED ||
        order.orderStatus === order_interface_1.OrderStatus.PROCESSING) {
        order.orderStatus = order_interface_1.OrderStatus.SHIPPED;
        order.statusHistory.push({
            status: order_interface_1.OrderStatus.SHIPPED,
            note: `Shipment created: ${trackingId}`,
            timestamp: new Date(),
        });
    }
    yield order.save();
    return order;
});
// ============================================
// ❌ CANCEL ORDER
// ============================================
const cancelOrder = (id, reason, cancelledBy, cancelledByName) => __awaiter(void 0, void 0, void 0, function* () {
    const order = yield order_model_1.Order.findById(id);
    if (!order) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Order not found");
    }
    const cancelableStatuses = [
        order_interface_1.OrderStatus.PENDING,
        order_interface_1.OrderStatus.CONFIRMED,
        order_interface_1.OrderStatus.PROCESSING,
        order_interface_1.OrderStatus.READY_TO_SHIP,
    ];
    if (!cancelableStatuses.includes(order.orderStatus)) {
        throw new AppError_1.default(http_status_codes_1.default.BAD_REQUEST, `Cannot cancel order in ${order.orderStatus} status`);
    }
    order.orderStatus = order_interface_1.OrderStatus.CANCELLED;
    order.statusHistory.push({
        status: order_interface_1.OrderStatus.CANCELLED,
        changedBy: cancelledBy ? new mongoose_1.Types.ObjectId(cancelledBy) : undefined,
        changedByName: cancelledByName,
        note: `Cancelled: ${reason}`,
        timestamp: new Date(),
    });
    // 🔥 Restore stock
    for (const item of order.items) {
        yield product_model_1.Product.findByIdAndUpdate(item.productId, {
            $inc: { stock: item.quantity },
        });
    }
    yield order.save();
    return order;
});
// ============================================
// 🗑️ SOFT DELETE
// ============================================
const deleteOrder = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const order = yield order_model_1.Order.findByIdAndUpdate(id, { isDeleted: true }, { new: true });
    if (!order) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Order not found");
    }
    return order;
});
// ============================================
// 📊 ORDER STATS (for dashboard)
// ============================================
const getOrderStats = () => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const [total, pending, processing, delivered, completed, cancelled, revenueAgg, todayOrders,] = yield Promise.all([
        order_model_1.Order.countDocuments({ isDeleted: false }),
        order_model_1.Order.countDocuments({ orderStatus: order_interface_1.OrderStatus.PENDING, isDeleted: false }),
        order_model_1.Order.countDocuments({
            orderStatus: {
                $in: [
                    order_interface_1.OrderStatus.CONFIRMED,
                    order_interface_1.OrderStatus.PROCESSING,
                    order_interface_1.OrderStatus.READY_TO_SHIP,
                ],
            },
            isDeleted: false,
        }),
        order_model_1.Order.countDocuments({ orderStatus: order_interface_1.OrderStatus.DELIVERED, isDeleted: false }),
        order_model_1.Order.countDocuments({ orderStatus: order_interface_1.OrderStatus.COMPLETED, isDeleted: false }),
        order_model_1.Order.countDocuments({ orderStatus: order_interface_1.OrderStatus.CANCELLED, isDeleted: false }),
        order_model_1.Order.aggregate([
            { $match: { orderStatus: order_interface_1.OrderStatus.COMPLETED, isDeleted: false } },
            { $group: { _id: null, total: { $sum: "$grandTotal" } } },
        ]),
        order_model_1.Order.countDocuments({
            createdAt: {
                $gte: new Date(new Date().setHours(0, 0, 0, 0)),
            },
            isDeleted: false,
        }),
    ]);
    const totalRevenue = ((_a = revenueAgg[0]) === null || _a === void 0 ? void 0 : _a.total) || 0;
    return {
        total,
        pending,
        processing,
        delivered,
        completed,
        cancelled,
        totalRevenue,
        todayOrders,
        completionRate: total > 0 ? Math.round((completed / total) * 100) : 0,
    };
});
exports.orderService = {
    createOrder,
    getAllOrders,
    getUserOrders,
    getOrderById,
    getOrderByNumber,
    updateOrderStatus,
    recordPayment,
    updateOrder,
    linkShipment,
    cancelOrder,
    deleteOrder,
    getOrderStats,
};
