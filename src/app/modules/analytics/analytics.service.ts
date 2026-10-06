import { ShipmentTracking } from "../tracking/tracking.model";
import { ShipmentStatus } from "../tracking/tracking.interface";
import { User } from "../user/user.model";
import { Quotation } from "../quotation/quotation.model";
import { QuotationStatus } from "../quotation/quotation.interface";
import { Order } from "../order/order.model";
import { OrderStatus } from "../order/order.interface";
import { Product } from "../product/product.model";
import { Shipment } from "../shipment/shipment.model";

// ============================================
// 🔥 COMPREHENSIVE DASHBOARD STATS
// ============================================
const getAdminDashboardStats = async () => {
  const [
    totalOrders,
    pendingOrders,
    processingOrders,
    deliveredOrders,
    completedOrders,
    cancelledOrders,
    revenueAgg,
    pendingQuotations,
    totalProducts,
    totalUsers,
    corporateBuyers,
    activeShipments,
    recentOrders,
    recentShipments,
    monthlyRevenue,
  ] = await Promise.all([
    // Orders
    Order.countDocuments({ isDeleted: false }),

    Order.countDocuments({
      orderStatus: OrderStatus.PENDING,
      isDeleted: false,
    }),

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

    Order.countDocuments({
      orderStatus: OrderStatus.DELIVERED,
      isDeleted: false,
    }),

    Order.countDocuments({
      orderStatus: OrderStatus.COMPLETED,
      isDeleted: false,
    }),

    Order.countDocuments({
      orderStatus: OrderStatus.CANCELLED,
      isDeleted: false,
    }),

    // Total Revenue
    Order.aggregate([
      {
        $match: {
          orderStatus: {
            $in: [OrderStatus.DELIVERED, OrderStatus.COMPLETED],
          },
          isDeleted: false,
        },
      },
      { $group: { _id: null, total: { $sum: "$grandTotal" } } },
    ]),

    // Quotations
    Quotation.countDocuments({ status: QuotationStatus.PENDING }),

    // Products
    Product.countDocuments({ isDeleted: false, isActive: true }),

    // Users
    User.countDocuments({ isDeleted: false }),

    User.countDocuments({
      role: "CORPORATE_BUYER",
      isDeleted: false,
    }),

    // Active Shipments
    Shipment.countDocuments({
      currentStatus: {
        $in: [
          ShipmentStatus.PICKED_UP,
          ShipmentStatus.IN_TRANSIT,
          ShipmentStatus.OUT_FOR_DELIVERY,
        ],
      },
      isDeleted: false,
    }),

    // Recent Orders (5)
    Order.find({ isDeleted: false })
      .sort({ createdAt: -1 })
      .limit(5)
      .select(
        "orderNumber companyInfo.companyName grandTotal orderStatus createdAt"
      )
      .lean(),

    // Recent Shipments (5)
    Shipment.find({ isDeleted: false })
      .sort({ createdAt: -1 })
      .limit(5)
      .select(
        "trackingId orderNumber customer.name currentStatus createdAt"
      )
      .lean(),

    // Monthly Revenue (last 6 months)
    Order.aggregate([
      {
        $match: {
          orderStatus: {
            $in: [OrderStatus.DELIVERED, OrderStatus.COMPLETED],
          },
          isDeleted: false,
          createdAt: {
            $gte: new Date(
              new Date().setMonth(new Date().getMonth() - 5)
            ),
          },
        },
      },
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" },
          },
          revenue: { $sum: "$grandTotal" },
          orders: { $sum: 1 },
        },
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } },
    ]),
  ]);

  const totalRevenue = revenueAgg[0]?.total || 0;

  // Format monthly revenue
  const monthNames = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];

  const revenueTrend = monthlyRevenue.map((m) => ({
    month: monthNames[m._id.month - 1],
    revenue: m.revenue,
    orders: m.orders,
  }));

  return {
    overview: {
      totalOrders,
      pendingOrders,
      processingOrders,
      deliveredOrders,
      completedOrders,
      cancelledOrders,
      totalRevenue,
      pendingQuotations,
      totalProducts,
      totalUsers,
      corporateBuyers,
      activeShipments,
      completionRate:
        totalOrders > 0
          ? Math.round((completedOrders / totalOrders) * 100)
          : 0,
    },
    revenueTrend,
    recentOrders,
    recentShipments,
  };
};

export const analyticsService = {
  getAdminDashboardStats,
};