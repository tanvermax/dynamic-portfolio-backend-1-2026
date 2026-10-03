import {
  OrderStatus,
  PaymentMethod,
  PaymentStatus,
  OrderPriority,
} from "./order.interface";

export const OrderStatusOptions = [
  { value: OrderStatus.PENDING, label: "Pending" },
  { value: OrderStatus.CONFIRMED, label: "Confirmed" },
  { value: OrderStatus.PROCESSING, label: "Processing" },
  { value: OrderStatus.READY_TO_SHIP, label: "Ready to Ship" },
  { value: OrderStatus.SHIPPED, label: "Shipped" },
  { value: OrderStatus.IN_TRANSIT, label: "In Transit" },
  { value: OrderStatus.OUT_FOR_DELIVERY, label: "Out for Delivery" },
  { value: OrderStatus.DELIVERED, label: "Delivered" },
  { value: OrderStatus.COMPLETED, label: "Completed" },
  { value: OrderStatus.CANCELLED, label: "Cancelled" },
  { value: OrderStatus.RETURNED, label: "Returned" },
  { value: OrderStatus.REFUNDED, label: "Refunded" },
];

export const PaymentMethodOptions = [
  { value: PaymentMethod.CASH, label: "Advance / Bank Transfer" },
  { value: PaymentMethod.LC, label: "Letter of Credit (L/C)" },
  { value: PaymentMethod.CREDIT, label: "30-Day Corporate Credit" },
  { value: PaymentMethod.ONLINE, label: "Online Payment" },
];

export const PaymentStatusOptions = [
  { value: PaymentStatus.UNPAID, label: "Unpaid" },
  { value: PaymentStatus.PARTIAL, label: "Partial" },
  { value: PaymentStatus.PAID, label: "Paid" },
  { value: PaymentStatus.REFUNDED, label: "Refunded" },
];

export const OrderPriorityOptions = [
  { value: OrderPriority.STANDARD, label: "Standard" },
  { value: OrderPriority.HIGH, label: "High" },
  { value: OrderPriority.URGENT, label: "Urgent" },
];

// Status transition rules — কোন status থেকে কোনটায় যাওয়া যাবে
export const AllowedStatusTransitions: Record<OrderStatus, OrderStatus[]> = {
  [OrderStatus.PENDING]: [
    OrderStatus.CONFIRMED,
    OrderStatus.CANCELLED,
  ],
  [OrderStatus.CONFIRMED]: [
    OrderStatus.PROCESSING,
    OrderStatus.CANCELLED,
  ],
  [OrderStatus.PROCESSING]: [
    OrderStatus.READY_TO_SHIP,
    OrderStatus.CANCELLED,
  ],
  [OrderStatus.READY_TO_SHIP]: [
    OrderStatus.SHIPPED,
    OrderStatus.CANCELLED,
  ],
  [OrderStatus.SHIPPED]: [
    OrderStatus.IN_TRANSIT,
    OrderStatus.RETURNED,
  ],
  [OrderStatus.IN_TRANSIT]: [
    OrderStatus.OUT_FOR_DELIVERY,
    OrderStatus.RETURNED,
  ],
  [OrderStatus.OUT_FOR_DELIVERY]: [
    OrderStatus.DELIVERED,
    OrderStatus.RETURNED,
  ],
  [OrderStatus.DELIVERED]: [
    OrderStatus.COMPLETED,
    OrderStatus.RETURNED,
  ],
  [OrderStatus.COMPLETED]: [
    OrderStatus.RETURNED,
  ],
  [OrderStatus.CANCELLED]: [],
  [OrderStatus.RETURNED]: [OrderStatus.REFUNDED],
  [OrderStatus.REFUNDED]: [],
};