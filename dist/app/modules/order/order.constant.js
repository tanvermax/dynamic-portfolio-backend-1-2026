"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AllowedStatusTransitions = exports.OrderPriorityOptions = exports.PaymentStatusOptions = exports.PaymentMethodOptions = exports.OrderStatusOptions = void 0;
const order_interface_1 = require("./order.interface");
exports.OrderStatusOptions = [
    { value: order_interface_1.OrderStatus.PENDING, label: "Pending" },
    { value: order_interface_1.OrderStatus.CONFIRMED, label: "Confirmed" },
    { value: order_interface_1.OrderStatus.PROCESSING, label: "Processing" },
    { value: order_interface_1.OrderStatus.READY_TO_SHIP, label: "Ready to Ship" },
    { value: order_interface_1.OrderStatus.SHIPPED, label: "Shipped" },
    { value: order_interface_1.OrderStatus.IN_TRANSIT, label: "In Transit" },
    { value: order_interface_1.OrderStatus.OUT_FOR_DELIVERY, label: "Out for Delivery" },
    { value: order_interface_1.OrderStatus.DELIVERED, label: "Delivered" },
    { value: order_interface_1.OrderStatus.COMPLETED, label: "Completed" },
    { value: order_interface_1.OrderStatus.CANCELLED, label: "Cancelled" },
    { value: order_interface_1.OrderStatus.RETURNED, label: "Returned" },
    { value: order_interface_1.OrderStatus.REFUNDED, label: "Refunded" },
];
exports.PaymentMethodOptions = [
    { value: order_interface_1.PaymentMethod.CASH, label: "Advance / Bank Transfer" },
    { value: order_interface_1.PaymentMethod.LC, label: "Letter of Credit (L/C)" },
    { value: order_interface_1.PaymentMethod.CREDIT, label: "30-Day Corporate Credit" },
    { value: order_interface_1.PaymentMethod.ONLINE, label: "Online Payment" },
];
exports.PaymentStatusOptions = [
    { value: order_interface_1.PaymentStatus.UNPAID, label: "Unpaid" },
    { value: order_interface_1.PaymentStatus.PARTIAL, label: "Partial" },
    { value: order_interface_1.PaymentStatus.PAID, label: "Paid" },
    { value: order_interface_1.PaymentStatus.REFUNDED, label: "Refunded" },
];
exports.OrderPriorityOptions = [
    { value: order_interface_1.OrderPriority.STANDARD, label: "Standard" },
    { value: order_interface_1.OrderPriority.HIGH, label: "High" },
    { value: order_interface_1.OrderPriority.URGENT, label: "Urgent" },
];
// Status transition rules — কোন status থেকে কোনটায় যাওয়া যাবে
exports.AllowedStatusTransitions = {
    [order_interface_1.OrderStatus.PENDING]: [
        order_interface_1.OrderStatus.CONFIRMED,
        order_interface_1.OrderStatus.CANCELLED,
    ],
    [order_interface_1.OrderStatus.CONFIRMED]: [
        order_interface_1.OrderStatus.PROCESSING,
        order_interface_1.OrderStatus.CANCELLED,
    ],
    [order_interface_1.OrderStatus.PROCESSING]: [
        order_interface_1.OrderStatus.READY_TO_SHIP,
        order_interface_1.OrderStatus.CANCELLED,
    ],
    [order_interface_1.OrderStatus.READY_TO_SHIP]: [
        order_interface_1.OrderStatus.SHIPPED,
        order_interface_1.OrderStatus.CANCELLED,
    ],
    [order_interface_1.OrderStatus.SHIPPED]: [
        order_interface_1.OrderStatus.IN_TRANSIT,
        order_interface_1.OrderStatus.RETURNED,
    ],
    [order_interface_1.OrderStatus.IN_TRANSIT]: [
        order_interface_1.OrderStatus.OUT_FOR_DELIVERY,
        order_interface_1.OrderStatus.RETURNED,
    ],
    [order_interface_1.OrderStatus.OUT_FOR_DELIVERY]: [
        order_interface_1.OrderStatus.DELIVERED,
        order_interface_1.OrderStatus.RETURNED,
    ],
    [order_interface_1.OrderStatus.DELIVERED]: [
        order_interface_1.OrderStatus.COMPLETED,
        order_interface_1.OrderStatus.RETURNED,
    ],
    [order_interface_1.OrderStatus.COMPLETED]: [
        order_interface_1.OrderStatus.RETURNED,
    ],
    [order_interface_1.OrderStatus.CANCELLED]: [],
    [order_interface_1.OrderStatus.RETURNED]: [order_interface_1.OrderStatus.REFUNDED],
    [order_interface_1.OrderStatus.REFUNDED]: [],
};
