import httpStatus from "http-status-codes";
import { Types } from "mongoose";
import AppError from "../../errorHelper/AppError";
import { Order } from "../order/order.model";
import {
  IShipment,
  ShipmentStatus,
} from "./shipment.interface";
import { Shipment } from "./shipment.model";
import { AllowedShipmentTransitions } from "./shipment.constant";

// ============================================
// 📝 CREATE SHIPMENT (Admin)
// ============================================
const createShipment = async (
  payload: Partial<IShipment>,
  createdBy?: string,
  createdByName?: string
) => {
  if (!payload.orderId) {
    throw new AppError(httpStatus.BAD_REQUEST, "Order ID is required");
  }

  // 🔥 Verify order exists
  const order = await Order.findById(payload.orderId);
  if (!order) {
    throw new AppError(httpStatus.NOT_FOUND, "Order not found");
  }

  if (order.isDeleted) {
    throw new AppError(httpStatus.BAD_REQUEST, "Cannot create shipment for deleted order");
  }

  // Prevent duplicate shipment for same order (optional — can allow multiple)
  const existing = await Shipment.findOne({
    orderId: payload.orderId,
    isDeleted: false,
  });
  if (existing) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      `Shipment already exists for this order (Tracking: ${existing.trackingId})`
    );
  }

  const shipmentPayload: Partial<IShipment> = {
    ...payload,
    orderId: new Types.ObjectId(payload.orderId),
    orderNumber: order.orderNumber,
    userId: order.userId,
    currentStatus: ShipmentStatus.PENDING,
    statusHistory: [
      {
        status: ShipmentStatus.PENDING,
        location: "SolveX Central Warehouse",
        note: "Shipment created",
        updatedAt: new Date(),
        updatedBy: createdBy ? new Types.ObjectId(createdBy) : undefined,
        updatedByName: createdByName,
      },
    ],
    createdBy: createdBy ? new Types.ObjectId(createdBy) : undefined,
  };

  const shipment = await Shipment.create(shipmentPayload);

  // 🔥 Update order status → SHIPPED
  if (
    order.orderStatus !== "SHIPPED" &&
    order.orderStatus !== "IN_TRANSIT"
  ) {
    order.orderStatus = "SHIPPED" as any;
    order.shipmentTrackingIds = order.shipmentTrackingIds || [];
    order.shipmentTrackingIds.push(shipment.trackingId);
    order.statusHistory.push({
      status: "SHIPPED" as any,
      note: `Shipment created: ${shipment.trackingId}`,
      timestamp: new Date(),
    } as any);
    await order.save();
  }

  return shipment;
};

// ============================================
// 📋 GET ALL SHIPMENTS (Admin)
// ============================================
const getAllShipments = async (query: any = {}) => {
  const {
    status,
    priority,
    search,
    startDate,
    endDate,
    page = 1,
    limit = 20,
  } = query;

  const filter: any = { isDeleted: false };

  if (status) filter.currentStatus = status;
  if (priority) filter.priority = priority;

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
    if (startDate) filter.createdAt.$gte = new Date(startDate);
    if (endDate) filter.createdAt.$lte = new Date(endDate);
  }

  const skip = (Number(page) - 1) * Number(limit);

  const [shipments, total] = await Promise.all([
    Shipment.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .populate("orderId", "orderNumber grandTotal")
      .populate("userId", "name email"),
    Shipment.countDocuments(filter),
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
};

// ============================================
// 🔍 GET BY TRACKING ID (Public + Admin)
// ============================================
const getByTrackingId = async (trackingId: string) => {
  const shipment = await Shipment.findOne({
    trackingId: trackingId.toUpperCase(),
    isDeleted: false,
  })
    .populate("orderId", "orderNumber items grandTotal")
    .populate("userId", "name email");

  if (!shipment) {
    throw new AppError(httpStatus.NOT_FOUND, "Shipment not found");
  }
  return shipment;
};

// ============================================
// 🔍 GET BY ID
// ============================================
const getById = async (id: string) => {
  const shipment = await Shipment.findById(id)
    .populate("orderId", "orderNumber items grandTotal")
    .populate("userId", "name email phone");

  if (!shipment) {
    throw new AppError(httpStatus.NOT_FOUND, "Shipment not found");
  }
  return shipment;
};

// ============================================
// 🔥 UPDATE STATUS (Admin) — with transition rules
// ============================================
const updateShipmentStatus = async (
  id: string,
  payload: {
    status: ShipmentStatus;
    location?: string;
    note?: string;
  },
  updatedBy?: string,
  updatedByName?: string
) => {
  const shipment = await Shipment.findById(id);
  if (!shipment) {
    throw new AppError(httpStatus.NOT_FOUND, "Shipment not found");
  }

  const currentStatus = shipment.currentStatus;
  const newStatus = payload.status;

  // 🔥 Transition validation
  const allowed = AllowedShipmentTransitions[currentStatus] || [];
  if (!allowed.includes(newStatus)) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      `Cannot transition from ${currentStatus} to ${newStatus}`
    );
  }

  shipment.currentStatus = newStatus;

  shipment.statusHistory.push({
    status: newStatus,
    location: payload.location || "In Transit Facility",
    note: payload.note || `Status changed to ${newStatus}`,
    updatedAt: new Date(),
    updatedBy: updatedBy ? new Types.ObjectId(updatedBy) : undefined,
    updatedByName,
  });

  // Timeline markers
  if (newStatus === ShipmentStatus.PICKED_UP) {
    shipment.dispatchedAt = new Date();
  }
  if (newStatus === ShipmentStatus.DELIVERED) {
    shipment.actualDeliveryDate = new Date();
  }

  shipment.updatedBy = updatedBy ? new Types.ObjectId(updatedBy) : undefined;

  await shipment.save();

  // 🔥 Sync with order if delivered
  if (newStatus === ShipmentStatus.DELIVERED) {
    await Order.findByIdAndUpdate(shipment.orderId, {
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

  if (newStatus === ShipmentStatus.CANCELLED || newStatus === ShipmentStatus.RETURNED) {
    await Order.findByIdAndUpdate(shipment.orderId, {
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
};

// ============================================
// ✏️ UPDATE SHIPMENT (limited fields)
// ============================================
const updateShipment = async (
  id: string,
  payload: Partial<IShipment>,
  updatedBy?: string
) => {
  const allowed: (keyof IShipment)[] = [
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

  const update: any = {};
  for (const key of allowed) {
    if (payload[key] !== undefined) {
      update[key] = payload[key];
    }
  }

  update.updatedBy = updatedBy ? new Types.ObjectId(updatedBy) : undefined;

  const shipment = await Shipment.findByIdAndUpdate(id, update, {
    new: true,
    runValidators: true,
  });

  if (!shipment) {
    throw new AppError(httpStatus.NOT_FOUND, "Shipment not found");
  }
  return shipment;
};

// ============================================
// 🗑️ SOFT DELETE
// ============================================
const deleteShipment = async (id: string) => {
  const shipment = await Shipment.findByIdAndUpdate(
    id,
    { isDeleted: true },
    { new: true }
  );
  if (!shipment) {
    throw new AppError(httpStatus.NOT_FOUND, "Shipment not found");
  }
  return shipment;
};

// ============================================
// 📊 SHIPMENT STATS
// ============================================
const getShipmentStats = async () => {
  const [total, pending, pickedUp, inTransit, outForDelivery, delivered, returned, cancelled] =
    await Promise.all([
      Shipment.countDocuments({ isDeleted: false }),
      Shipment.countDocuments({ currentStatus: ShipmentStatus.PENDING, isDeleted: false }),
      Shipment.countDocuments({ currentStatus: ShipmentStatus.PICKED_UP, isDeleted: false }),
      Shipment.countDocuments({ currentStatus: ShipmentStatus.IN_TRANSIT, isDeleted: false }),
      Shipment.countDocuments({ currentStatus: ShipmentStatus.OUT_FOR_DELIVERY, isDeleted: false }),
      Shipment.countDocuments({ currentStatus: ShipmentStatus.DELIVERED, isDeleted: false }),
      Shipment.countDocuments({ currentStatus: ShipmentStatus.RETURNED, isDeleted: false }),
      Shipment.countDocuments({ currentStatus: ShipmentStatus.CANCELLED, isDeleted: false }),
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
};

export const shipmentService = {
  createShipment,
  getAllShipments,
  getByTrackingId,
  getById,
  updateShipmentStatus,
  updateShipment,
  deleteShipment,
  getShipmentStats,
};