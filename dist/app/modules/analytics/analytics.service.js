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
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyticsService = void 0;
const tracking_interface_1 = require("../tracking/tracking.interface");
const user_model_1 = require("../user/user.model");
const quotation_model_1 = require("../quotation/quotation.model");
const quotation_interface_1 = require("../quotation/quotation.interface");
const order_model_1 = require("../order/order.model");
const order_interface_1 = require("../order/order.interface");
const product_model_1 = require("../product/product.model");
const shipment_model_1 = require("../shipment/shipment.model");
// ============================================
// 🔥 COMPREHENSIVE DASHBOARD STATS
// ============================================
const getAdminDashboardStats = () => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const [totalOrders, pendingOrders, processingOrders, deliveredOrders, completedOrders, cancelledOrders, revenueAgg, pendingQuotations, totalProducts, totalUsers, corporateBuyers, activeShipments, recentOrders, recentShipments, monthlyRevenue,] = yield Promise.all([
        // Orders
        order_model_1.Order.countDocuments({ isDeleted: false }),
        order_model_1.Order.countDocuments({
            orderStatus: order_interface_1.OrderStatus.PENDING,
            isDeleted: false,
        }),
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
        order_model_1.Order.countDocuments({
            orderStatus: order_interface_1.OrderStatus.DELIVERED,
            isDeleted: false,
        }),
        order_model_1.Order.countDocuments({
            orderStatus: order_interface_1.OrderStatus.COMPLETED,
            isDeleted: false,
        }),
        order_model_1.Order.countDocuments({
            orderStatus: order_interface_1.OrderStatus.CANCELLED,
            isDeleted: false,
        }),
        // Total Revenue
        order_model_1.Order.aggregate([
            {
                $match: {
                    orderStatus: {
                        $in: [order_interface_1.OrderStatus.DELIVERED, order_interface_1.OrderStatus.COMPLETED],
                    },
                    isDeleted: false,
                },
            },
            { $group: { _id: null, total: { $sum: "$grandTotal" } } },
        ]),
        // Quotations
        quotation_model_1.Quotation.countDocuments({ status: quotation_interface_1.QuotationStatus.PENDING }),
        // Products
        product_model_1.Product.countDocuments({ isDeleted: false, isActive: true }),
        // Users
        user_model_1.User.countDocuments({ isDeleted: false }),
        user_model_1.User.countDocuments({
            role: "CORPORATE_BUYER",
            isDeleted: false,
        }),
        // Active Shipments
        shipment_model_1.Shipment.countDocuments({
            currentStatus: {
                $in: [
                    tracking_interface_1.ShipmentStatus.PICKED_UP,
                    tracking_interface_1.ShipmentStatus.IN_TRANSIT,
                    tracking_interface_1.ShipmentStatus.OUT_FOR_DELIVERY,
                ],
            },
            isDeleted: false,
        }),
        // Recent Orders (5)
        order_model_1.Order.find({ isDeleted: false })
            .sort({ createdAt: -1 })
            .limit(5)
            .select("orderNumber companyInfo.companyName grandTotal orderStatus createdAt")
            .lean(),
        // Recent Shipments (5)
        shipment_model_1.Shipment.find({ isDeleted: false })
            .sort({ createdAt: -1 })
            .limit(5)
            .select("trackingId orderNumber customer.name currentStatus createdAt")
            .lean(),
        // Monthly Revenue (last 6 months)
        order_model_1.Order.aggregate([
            {
                $match: {
                    orderStatus: {
                        $in: [order_interface_1.OrderStatus.DELIVERED, order_interface_1.OrderStatus.COMPLETED],
                    },
                    isDeleted: false,
                    createdAt: {
                        $gte: new Date(new Date().setMonth(new Date().getMonth() - 5)),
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
    const totalRevenue = ((_a = revenueAgg[0]) === null || _a === void 0 ? void 0 : _a.total) || 0;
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
            completionRate: totalOrders > 0
                ? Math.round((completedOrders / totalOrders) * 100)
                : 0,
        },
        revenueTrend,
        recentOrders,
        recentShipments,
    };
});
exports.analyticsService = {
    getAdminDashboardStats,
};
