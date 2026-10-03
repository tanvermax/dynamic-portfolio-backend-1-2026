"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderPriority = exports.PaymentStatus = exports.PaymentMethod = exports.OrderStatus = void 0;
// ============================================
// 🎯 ORDER STATUS WORKFLOW
// ============================================
var OrderStatus;
(function (OrderStatus) {
    OrderStatus["PENDING"] = "PENDING";
    OrderStatus["CONFIRMED"] = "CONFIRMED";
    OrderStatus["PROCESSING"] = "PROCESSING";
    OrderStatus["READY_TO_SHIP"] = "READY_TO_SHIP";
    OrderStatus["SHIPPED"] = "SHIPPED";
    OrderStatus["IN_TRANSIT"] = "IN_TRANSIT";
    OrderStatus["OUT_FOR_DELIVERY"] = "OUT_FOR_DELIVERY";
    OrderStatus["DELIVERED"] = "DELIVERED";
    OrderStatus["COMPLETED"] = "COMPLETED";
    OrderStatus["CANCELLED"] = "CANCELLED";
    OrderStatus["RETURNED"] = "RETURNED";
    OrderStatus["REFUNDED"] = "REFUNDED";
})(OrderStatus || (exports.OrderStatus = OrderStatus = {}));
// ============================================
// 💳 PAYMENT
// ============================================
var PaymentMethod;
(function (PaymentMethod) {
    PaymentMethod["CASH"] = "CASH";
    PaymentMethod["LC"] = "LC";
    PaymentMethod["CREDIT"] = "CREDIT";
    PaymentMethod["ONLINE"] = "ONLINE";
})(PaymentMethod || (exports.PaymentMethod = PaymentMethod = {}));
var PaymentStatus;
(function (PaymentStatus) {
    PaymentStatus["UNPAID"] = "UNPAID";
    PaymentStatus["PARTIAL"] = "PARTIAL";
    PaymentStatus["PAID"] = "PAID";
    PaymentStatus["REFUNDED"] = "REFUNDED";
})(PaymentStatus || (exports.PaymentStatus = PaymentStatus = {}));
var OrderPriority;
(function (OrderPriority) {
    OrderPriority["STANDARD"] = "STANDARD";
    OrderPriority["HIGH"] = "HIGH";
    OrderPriority["URGENT"] = "URGENT";
})(OrderPriority || (exports.OrderPriority = OrderPriority = {}));
