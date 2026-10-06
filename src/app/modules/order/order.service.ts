import httpStatus from "http-status-codes";
import { Types } from "mongoose";
import AppError from "../../errorHelper/AppError";
import { Product } from "../product/product.model";
import { User } from "../user/user.model";
import {
  IOrder,
  OrderStatus,
  PaymentStatus,
  PaymentMethod,
  IOrderItem,
} from "./order.interface";
import { Order } from "./order.model";
import { AllowedStatusTransitions } from "./order.constant";

// ============================================
// 📝 CREATE ORDER
// ============================================
const createOrder = async (
  payload: Partial<IOrder>,
  createdBy?: string
) => {
  if (!payload.items || payload.items.length === 0) {
    throw new AppError(httpStatus.BAD_REQUEST, "Order must have items");
  }

  // 🔥 Validate products exist + price integrity
  const enrichedItems: IOrderItem[] = [];

  for (const item of payload.items) {
    const product = await Product.findById(item.productId);
    if (!product) {
      throw new AppError(
        httpStatus.NOT_FOUND,
        `Product not found: ${item.productName}`
      );
    }

    // Use product snapshot from DB (trust DB, not client)
    const unitPrice = product.discountPrice || product.price;
    const total = (unitPrice - (item.discount || 0)) * item.quantity;

    enrichedItems.push({
      productId: product._id as Types.ObjectId,
      productName: product.name,
      productSku: product.sku,
      productImage: product.images?.[0],
      quantity: item.quantity,
      unit: item.unit || product.unit || "pcs",
      unitPrice,
      discount: item.discount || 0,
      taxRate: item.taxRate ?? product.taxRate ?? 0,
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



const orderPayload: Partial<IOrder> = {
  ...payload,
  items: enrichedItems,

  // 🔥 Pricing — এই লাইনগুলো যোগ করুন
  subtotal,
  taxAmount,
  shippingCost,
  discountAmount,
  grandTotal,

  // Status
  orderStatus: OrderStatus.PENDING,
  paymentStatus: PaymentStatus.UNPAID,

  // Payment
  paidAmount: 0,
  dueAmount: grandTotal,        // 🔥 এটাও যোগ করুন
  payments: [],                  // 🔥 এটাও

  // Audit
  createdBy: createdBy ? new Types.ObjectId(createdBy) : undefined,
  statusHistory: [
    {
      status: OrderStatus.PENDING,
      changedBy: createdBy ? new Types.ObjectId(createdBy) : undefined,
      note: "Order created",
      timestamp: new Date(),
    },
  ],

  // 🔥 Defaults
  attachments: [],
  shipmentTrackingIds: [],
  isDeleted: false,
};

  const order = await Order.create(orderPayload);

  // 🔥 Decrement stock (optional — or do it when CONFIRMED)
  for (const item of enrichedItems) {
    await Product.findByIdAndUpdate(item.productId, {
      $inc: { stock: -item.quantity },
    });
  }

  return order;
};

// ============================================
// 📋 GET ALL ORDERS (Admin)
// ============================================
const getAllOrders = async (query: any = {}) => {
  const {
    status,
    paymentStatus,
    priority,
    search,
    startDate,
    endDate,
    page = 1,
    limit = 20,
  } = query;


const filter: any = { isDeleted: false };

// 🔥 Multiple status support (comma-separated)
if (status) {
  const statuses = String(status)
    .split(",")
    .map((s: string) => s.trim())
    .filter(Boolean);

  filter.orderStatus =
    statuses.length > 1 ? { $in: statuses } : statuses[0];
}
  if (paymentStatus) filter.paymentStatus = paymentStatus;
  if (priority) filter.priority = priority;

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
    if (startDate) filter.createdAt.$gte = new Date(startDate);
    if (endDate) filter.createdAt.$lte = new Date(endDate);
  }

  const skip = (Number(page) - 1) * Number(limit);

  const [orders, total] = await Promise.all([
    Order.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .populate("userId", "name email phone companyName")
      .populate("rfqId", "rfqNumber")
      .populate("quotationId", "quotationNumber"),
    Order.countDocuments(filter),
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
};

// ============================================
// 👤 GET USER'S ORDERS
// ============================================
const getUserOrders = async (userId: string, query: any = {}) => {
  const { status, page = 1, limit = 20 } = query;
  const filter: any = { userId, isDeleted: false };
  if (status) filter.orderStatus = status;

  const skip = (Number(page) - 1) * Number(limit);

  const [orders, total] = await Promise.all([
    Order.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    Order.countDocuments(filter),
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
};

// ============================================
// 🔍 GET ORDER BY ID
// ============================================
const getOrderById = async (id: string) => {
  const order = await Order.findById(id)
    .populate("userId", "name email phone companyName picture")
    .populate("rfqId", "rfqNumber")
    .populate("quotationId", "quotationNumber items total grandTotal");

  if (!order) {
    throw new AppError(httpStatus.NOT_FOUND, "Order not found");
  }
  return order;
};

// ============================================
// 🔍 GET BY ORDER NUMBER
// ============================================
const getOrderByNumber = async (orderNumber: string) => {
  const order = await Order.findOne({ orderNumber: orderNumber.toUpperCase() });
  if (!order) {
    throw new AppError(httpStatus.NOT_FOUND, "Order not found");
  }
  return order;
};

// ============================================
// 🔄 UPDATE STATUS (Admin) — with transition rules
// ============================================
const updateOrderStatus = async (
  id: string,
  payload: {
    status: OrderStatus;
    note?: string;
    deliveryNote?: string;
    actualDeliveryDate?: string;
  },
  changedBy?: string,
  changedByName?: string
) => {
  const order = await Order.findById(id);
  if (!order) {
    throw new AppError(httpStatus.NOT_FOUND, "Order not found");
  }

  const currentStatus = order.orderStatus;
  const newStatus = payload.status;

  // 🔥 Validate transition
  const allowed = AllowedStatusTransitions[currentStatus] || [];
  if (!allowed.includes(newStatus)) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      `Cannot transition from ${currentStatus} to ${newStatus}`
    );
  }

  order.orderStatus = newStatus;
  if (payload.deliveryNote) order.deliveryNote = payload.deliveryNote;

  if (newStatus === OrderStatus.DELIVERED) {
    order.actualDeliveryDate = payload.actualDeliveryDate
      ? new Date(payload.actualDeliveryDate)
      : new Date();
  }

  order.statusHistory.push({
    status: newStatus,
    changedBy: changedBy ? new Types.ObjectId(changedBy) : undefined,
    changedByName,
    note: payload.note || `Status changed to ${newStatus}`,
    timestamp: new Date(),
  });

  order.updatedBy = changedBy ? new Types.ObjectId(changedBy) : undefined;

  await order.save();
  return order;
};

// ============================================
// 💰 RECORD PAYMENT
// ============================================
const recordPayment = async (
  id: string,
  payload: {
    amount: number;
    method: PaymentMethod;
    transactionId?: string;
    reference?: string;
    note?: string;
  },
  receivedBy?: string
) => {
  const order = await Order.findById(id);
  if (!order) {
    throw new AppError(httpStatus.NOT_FOUND, "Order not found");
  }

  if (order.paymentStatus === PaymentStatus.REFUNDED) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "Cannot record payment on refunded order"
    );
  }

  const newPaid = (order.paidAmount || 0) + payload.amount;
  if (newPaid > order.grandTotal) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      `Payment exceeds grand total. Due: ${order.grandTotal - order.paidAmount}`
    );
  }

  order.payments.push({
    amount: payload.amount,
    method: payload.method,
    transactionId: payload.transactionId,
    reference: payload.reference,
    note: payload.note,
    paidAt: new Date(),
    receivedBy: receivedBy ? new Types.ObjectId(receivedBy) : undefined,
  });

  order.paidAmount = newPaid;
  order.dueAmount = Math.max(0, order.grandTotal - newPaid);

  if (newPaid >= order.grandTotal) {
    order.paymentStatus = PaymentStatus.PAID;
  } else if (newPaid > 0) {
    order.paymentStatus = PaymentStatus.PARTIAL;
  }

  // Auto-complete if delivered + fully paid
  if (
    order.paymentStatus === PaymentStatus.PAID &&
    order.orderStatus === OrderStatus.DELIVERED
  ) {
    order.orderStatus = OrderStatus.COMPLETED;
    order.statusHistory.push({
      status: OrderStatus.COMPLETED,
      note: "Auto-completed: Payment received in full",
      timestamp: new Date(),
    });
  }

  await order.save();
  return order;
};

// ============================================
// 📝 UPDATE ORDER (Admin — limited)
// ============================================
const updateOrder = async (
  id: string,
  payload: Partial<IOrder>,
  updatedBy?: string
) => {
  const order = await Order.findById(id);
  if (!order) {
    throw new AppError(httpStatus.NOT_FOUND, "Order not found");
  }

  // Only allow safe fields
  const allowed: (keyof IOrder)[] = [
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
      (order as any)[key] = payload[key];
    }
  }

  if (updatedBy) order.updatedBy = new Types.ObjectId(updatedBy);

  await order.save();
  return order;
};

// ============================================
// 🔗 LINK SHIPMENT
// ============================================
const linkShipment = async (orderId: string, trackingId: string) => {
  const order = await Order.findById(orderId);
  if (!order) {
    throw new AppError(httpStatus.NOT_FOUND, "Order not found");
  }

  if (!order.shipmentTrackingIds) order.shipmentTrackingIds = [];
  if (!order.shipmentTrackingIds.includes(trackingId)) {
    order.shipmentTrackingIds.push(trackingId);
  }

  // Auto-update status if not already shipped
  if (
    order.orderStatus === OrderStatus.READY_TO_SHIP ||
    order.orderStatus === OrderStatus.CONFIRMED ||
    order.orderStatus === OrderStatus.PROCESSING
  ) {
    order.orderStatus = OrderStatus.SHIPPED;
    order.statusHistory.push({
      status: OrderStatus.SHIPPED,
      note: `Shipment created: ${trackingId}`,
      timestamp: new Date(),
    });
  }

  await order.save();
  return order;
};

// ============================================
// ❌ CANCEL ORDER
// ============================================
const cancelOrder = async (
  id: string,
  reason: string,
  cancelledBy?: string,
  cancelledByName?: string
) => {
  const order = await Order.findById(id);
  if (!order) {
    throw new AppError(httpStatus.NOT_FOUND, "Order not found");
  }

  const cancelableStatuses = [
    OrderStatus.PENDING,
    OrderStatus.CONFIRMED,
    OrderStatus.PROCESSING,
    OrderStatus.READY_TO_SHIP,
  ];

  if (!cancelableStatuses.includes(order.orderStatus)) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      `Cannot cancel order in ${order.orderStatus} status`
    );
  }

  order.orderStatus = OrderStatus.CANCELLED;
  order.statusHistory.push({
    status: OrderStatus.CANCELLED,
    changedBy: cancelledBy ? new Types.ObjectId(cancelledBy) : undefined,
    changedByName: cancelledByName,
    note: `Cancelled: ${reason}`,
    timestamp: new Date(),
  });

  // 🔥 Restore stock
  for (const item of order.items) {
    await Product.findByIdAndUpdate(item.productId, {
      $inc: { stock: item.quantity },
    });
  }

  await order.save();
  return order;
};

// ============================================
// 🗑️ SOFT DELETE
// ============================================
const deleteOrder = async (id: string) => {
  const order = await Order.findByIdAndUpdate(
    id,
    { isDeleted: true },
    { new: true }
  );
  if (!order) {
    throw new AppError(httpStatus.NOT_FOUND, "Order not found");
  }
  return order;
};

// ============================================
// 📊 ORDER STATS (for dashboard)
// ============================================
const getOrderStats = async () => {
  const [
    total,
    pending,
    processing,
    delivered,
    completed,
    cancelled,
    revenueAgg,
    todayOrders,
  ] = await Promise.all([
    Order.countDocuments({ isDeleted: false }),
    Order.countDocuments({ orderStatus: OrderStatus.PENDING, isDeleted: false }),
    Order.countDocuments({
      orderStatus: {
        $in: [
          OrderStatus.CONFIRMED,
          OrderStatus.PROCESSING,
          OrderStatus.READY_TO_SHIP,
        ],
      },
      isDeleted: false,
    }),
    Order.countDocuments({ orderStatus: OrderStatus.DELIVERED, isDeleted: false }),
    Order.countDocuments({ orderStatus: OrderStatus.COMPLETED, isDeleted: false }),
    Order.countDocuments({ orderStatus: OrderStatus.CANCELLED, isDeleted: false }),
    Order.aggregate([
      { $match: { orderStatus: OrderStatus.COMPLETED, isDeleted: false } },
      { $group: { _id: null, total: { $sum: "$grandTotal" } } },
    ]),
    Order.countDocuments({
      createdAt: {
        $gte: new Date(new Date().setHours(0, 0, 0, 0)),
      },
      isDeleted: false,
    }),
  ]);

  const totalRevenue = revenueAgg[0]?.total || 0;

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
};

export const orderService = {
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