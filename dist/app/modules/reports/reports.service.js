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
exports.reportsService = void 0;
// src/modules/reports/reports.service.ts
const order_model_1 = require("../order/order.model");
const order_interface_1 = require("../order/order.interface");
const user_model_1 = require("../user/user.model");
const shipment_model_1 = require("../shipment/shipment.model");
// ============================================
// 🔥 Date Range Resolver
// ============================================
const getDateRange = (range) => {
    const now = new Date();
    const start = new Date();
    switch (range) {
        case "today":
            start.setHours(0, 0, 0, 0);
            break;
        case "yesterday":
            start.setDate(now.getDate() - 1);
            start.setHours(0, 0, 0, 0);
            break;
        case "last7days":
            start.setDate(now.getDate() - 7);
            break;
        case "last90days":
            start.setDate(now.getDate() - 90);
            break;
        case "lastyear":
            start.setFullYear(now.getFullYear() - 1);
            break;
        case "last30days":
        default:
            start.setDate(now.getDate() - 30);
            break;
    }
    return { start, end: now };
};
// ============================================
// 📊 GET REPORT (main)
// ============================================
const getReport = (query) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const { type = "sales", dateRange = "last30days" } = query;
    const range = getDateRange(dateRange);
    // ============================================
    // 🔥 OVERVIEW STATS
    // ============================================
    const [totalOrders, totalRevenue, totalUsers, totalShipments] = yield Promise.all([
        order_model_1.Order.countDocuments({
            isDeleted: false,
            createdAt: { $gte: range.start, $lte: range.end },
        }),
        order_model_1.Order.aggregate([
            {
                $match: {
                    isDeleted: false,
                    orderStatus: {
                        $in: [order_interface_1.OrderStatus.DELIVERED, order_interface_1.OrderStatus.COMPLETED],
                    },
                    createdAt: { $gte: range.start, $lte: range.end },
                },
            },
            { $group: { _id: null, total: { $sum: "$grandTotal" } } },
        ]),
        user_model_1.User.countDocuments({
            isDeleted: false,
            createdAt: { $gte: range.start, $lte: range.end },
        }),
        shipment_model_1.Shipment.countDocuments({
            isDeleted: false,
            createdAt: { $gte: range.start, $lte: range.end },
        }),
    ]);
    const revenue = ((_a = totalRevenue[0]) === null || _a === void 0 ? void 0 : _a.total) || 0;
    const averageOrderValue = totalOrders > 0 ? Math.round(revenue / totalOrders) : 0;
    // ============================================
    // 📈 REVENUE TREND (Daily)
    // ============================================
    const revenueTrend = yield order_model_1.Order.aggregate([
        {
            $match: {
                isDeleted: false,
                orderStatus: { $in: [order_interface_1.OrderStatus.DELIVERED, order_interface_1.OrderStatus.COMPLETED] },
                createdAt: { $gte: range.start, $lte: range.end },
            },
        },
        {
            $group: {
                _id: {
                    $dateToString: { format: "%Y-%m-%d", date: "$createdAt" },
                },
                revenue: { $sum: "$grandTotal" },
                orders: { $sum: 1 },
            },
        },
        { $sort: { _id: 1 } },
        {
            $project: {
                _id: 0,
                date: "$_id",
                revenue: 1,
                orders: 1,
            },
        },
    ]);
    // ============================================
    // 📦 ORDER STATUS DISTRIBUTION
    // ============================================
    const orderStatusAgg = yield order_model_1.Order.aggregate([
        {
            $match: {
                isDeleted: false,
                createdAt: { $gte: range.start, $lte: range.end },
            },
        },
        {
            $group: {
                _id: "$orderStatus",
                value: { $sum: 1 },
            },
        },
    ]);
    const orderStatus = orderStatusAgg.map((s) => ({
        name: s._id,
        value: s.value,
    }));
    // ============================================
    // 🚚 SHIPMENT STATUS DISTRIBUTION
    // ============================================
    const shipmentStatusAgg = yield shipment_model_1.Shipment.aggregate([
        {
            $match: {
                isDeleted: false,
                createdAt: { $gte: range.start, $lte: range.end },
            },
        },
        {
            $group: {
                _id: "$currentStatus",
                value: { $sum: 1 },
            },
        },
    ]);
    const shipmentStatus = shipmentStatusAgg.map((s) => ({
        name: s._id,
        value: s.value,
    }));
    // ============================================
    // 🏆 TOP PRODUCTS (by revenue)
    // ============================================
    const topProductsAgg = yield order_model_1.Order.aggregate([
        {
            $match: {
                isDeleted: false,
                orderStatus: { $in: [order_interface_1.OrderStatus.DELIVERED, order_interface_1.OrderStatus.COMPLETED] },
                createdAt: { $gte: range.start, $lte: range.end },
            },
        },
        { $unwind: "$items" },
        {
            $group: {
                _id: "$items.productName",
                sales: { $sum: "$items.quantity" },
                revenue: { $sum: "$items.total" },
            },
        },
        { $sort: { revenue: -1 } },
        { $limit: 10 },
        {
            $project: {
                _id: 0,
                name: "$_id",
                sales: 1,
                revenue: 1,
            },
        },
    ]);
    // ============================================
    // 👥 TOP CUSTOMERS (by revenue)
    // ============================================
    const topCustomersAgg = yield order_model_1.Order.aggregate([
        {
            $match: {
                isDeleted: false,
                orderStatus: { $in: [order_interface_1.OrderStatus.DELIVERED, order_interface_1.OrderStatus.COMPLETED] },
                createdAt: { $gte: range.start, $lte: range.end },
            },
        },
        {
            $group: {
                _id: "$companyInfo.email",
                name: { $first: "$companyInfo.companyName" },
                contactPerson: { $first: "$companyInfo.contactPerson" },
                email: { $first: "$companyInfo.email" },
                phone: { $first: "$companyInfo.phone" },
                totalSpent: { $sum: "$grandTotal" },
                orders: { $sum: 1 },
            },
        },
        { $sort: { totalSpent: -1 } },
        { $limit: 10 },
        {
            $project: {
                _id: 0,
                name: 1,
                contactPerson: 1,
                email: 1,
                phone: 1,
                totalSpent: 1,
                orders: 1,
            },
        },
    ]);
    // ============================================
    // 👤 USER GROWTH (monthly)
    // ============================================
    const userGrowth = yield user_model_1.User.aggregate([
        {
            $match: {
                isDeleted: false,
                createdAt: { $gte: range.start, $lte: range.end },
            },
        },
        {
            $group: {
                _id: {
                    year: { $year: "$createdAt" },
                    month: { $month: "$createdAt" },
                },
                users: { $sum: 1 },
            },
        },
        { $sort: { "_id.year": 1, "_id.month": 1 } },
        {
            $project: {
                _id: 0,
                year: "$_id.year",
                month: "$_id.month",
                users: 1,
            },
        },
    ]);
    // ============================================
    // 🏷️ CATEGORY DISTRIBUTION
    // ============================================
    const categoryDistAgg = yield order_model_1.Order.aggregate([
        {
            $match: {
                isDeleted: false,
                orderStatus: { $in: [order_interface_1.OrderStatus.DELIVERED, order_interface_1.OrderStatus.COMPLETED] },
                createdAt: { $gte: range.start, $lte: range.end },
            },
        },
        { $unwind: "$items" },
        {
            $lookup: {
                from: "products",
                localField: "items.productId",
                foreignField: "_id",
                as: "product",
            },
        },
        { $unwind: { path: "$product", preserveNullAndEmptyArrays: true } },
        {
            $lookup: {
                from: "categories",
                localField: "product.categoryId",
                foreignField: "_id",
                as: "category",
            },
        },
        { $unwind: { path: "$category", preserveNullAndEmptyArrays: true } },
        {
            $group: {
                _id: "$category.name",
                value: { $sum: "$items.total" },
            },
        },
        { $sort: { value: -1 } },
        { $limit: 6 },
        {
            $project: {
                _id: 0,
                name: { $ifNull: ["$_id", "Uncategorized"] },
                value: 1,
            },
        },
    ]);
    // ============================================
    // 📋 RECENT ORDERS
    // ============================================
    const recentOrders = yield order_model_1.Order.find({
        isDeleted: false,
        createdAt: { $gte: range.start, $lte: range.end },
    })
        .sort({ createdAt: -1 })
        .limit(5)
        .select("orderNumber companyInfo.companyName grandTotal orderStatus createdAt")
        .lean();
    return {
        summary: {
            totalRevenue: revenue,
            totalOrders,
            totalUsers,
            totalShipments,
            averageOrderValue,
        },
        charts: {
            revenueTrend,
            orderStatus,
            shipmentStatus,
            topProducts: topProductsAgg,
            userGrowth,
            categoryDistribution: categoryDistAgg,
        },
        topCustomers: topCustomersAgg,
        recentOrders,
    };
});
exports.reportsService = {
    getReport,
};
