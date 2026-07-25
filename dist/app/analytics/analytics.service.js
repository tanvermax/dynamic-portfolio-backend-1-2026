"use strict";
// src/modules/analytics/analytics.service.ts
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
exports.AnalyticsService = void 0;
const order_model_1 = require("../modules/order/order.model");
const trouser_model_1 = require("../modules/product/trouser/trouser.model");
const user_model_1 = require("../modules/user/user.model");
class AnalyticsService {
    // ✅ ড্যাশবোর্ডের সব স্ট্যাটিসটিক্স
    static getDashboardStats() {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, _b, _c;
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);
            // 📦 ১. অর্ডার সম্পর্কিত ডেটা
            const [totalOrders, pendingOrders, completedOrders, cancelledOrders, todayOrders] = yield Promise.all([
                order_model_1.OrderModel.countDocuments(),
                order_model_1.OrderModel.countDocuments({ status: "Pending" }),
                order_model_1.OrderModel.countDocuments({ status: "Completed" }),
                order_model_1.OrderModel.countDocuments({ status: "Cancelled" }),
                order_model_1.OrderModel.countDocuments({ createdAt: { $gte: today, $lt: tomorrow } }),
            ]);
            // 💰 ২. রেভিনিউ
            const [totalRevenueResult, todayRevenueResult] = yield Promise.all([
                order_model_1.OrderModel.aggregate([
                    { $match: { status: { $in: ["Completed", "Shipped"] } } },
                    { $group: { _id: null, total: { $sum: "$grandTotal" } } }
                ]),
                order_model_1.OrderModel.aggregate([
                    {
                        $match: {
                            status: { $in: ["Completed", "Shipped"] },
                            createdAt: { $gte: today, $lt: tomorrow }
                        }
                    },
                    { $group: { _id: null, total: { $sum: "$grandTotal" } } }
                ])
            ]);
            // 👤 ৩. ইউজার সম্পর্কিত ডেটা
            const [totalUsers, newUsersToday] = yield Promise.all([
                user_model_1.User.countDocuments(),
                user_model_1.User.countDocuments({ createdAt: { $gte: today, $lt: tomorrow } }),
            ]);
            // 📦 ৪. প্রোডাক্ট সম্পর্কিত ডেটা
            const [totalProducts, lowStockProducts] = yield Promise.all([
                trouser_model_1.Trouser.countDocuments(),
                trouser_model_1.Trouser.countDocuments({ stock: { $lt: 10, $gt: 0 } }),
            ]);
            // 🔥 ৫. জনপ্রিয় প্রোডাক্ট (শীর্ষ ৫)
            const popularProducts = yield order_model_1.OrderModel.aggregate([
                { $unwind: "$orderedItems" },
                {
                    $group: {
                        _id: "$orderedItems.product",
                        name: { $first: "$orderedItems.productName" },
                        totalSold: { $sum: "$orderedItems.quantity" },
                        revenue: { $sum: { $multiply: ["$orderedItems.price", "$orderedItems.quantity"] } }
                    }
                },
                { $sort: { totalSold: -1 } },
                { $limit: 5 }
            ]);
            // 📋 ৬. সাম্প্রতিক অর্ডার (শেষ ১০টি)
            const recentOrders = yield order_model_1.OrderModel.find()
                .sort({ createdAt: -1 })
                .limit(10)
                .select("trackingId totalPrice grandTotal status shippingAddress.name createdAt");
            // 📊 ৭. গত ৭ দিনের ডেইলি স্ট্যাটস
            const last7Days = [];
            for (let i = 6; i >= 0; i--) {
                const date = new Date(today);
                date.setDate(date.getDate() - i);
                const nextDate = new Date(date);
                nextDate.setDate(nextDate.getDate() + 1);
                const [orders, revenue, newUsers] = yield Promise.all([
                    order_model_1.OrderModel.countDocuments({
                        createdAt: { $gte: date, $lt: nextDate }
                    }),
                    order_model_1.OrderModel.aggregate([
                        {
                            $match: {
                                status: { $in: ["Completed", "Shipped"] },
                                createdAt: { $gte: date, $lt: nextDate }
                            }
                        },
                        { $group: { _id: null, total: { $sum: "$grandTotal" } } }
                    ]),
                    user_model_1.User.countDocuments({
                        createdAt: { $gte: date, $lt: nextDate }
                    }),
                ]);
                last7Days.push({
                    date: date.toLocaleDateString("bn"),
                    orders,
                    revenue: ((_a = revenue[0]) === null || _a === void 0 ? void 0 : _a.total) || 0,
                    newUsers,
                });
            }
            return {
                // 📦 অর্ডার স্ট্যাটস
                totalOrders,
                pendingOrders,
                completedOrders,
                cancelledOrders,
                todayOrders,
                // 💰 রেভিনিউ
                totalRevenue: ((_b = totalRevenueResult[0]) === null || _b === void 0 ? void 0 : _b.total) || 0,
                todayRevenue: ((_c = todayRevenueResult[0]) === null || _c === void 0 ? void 0 : _c.total) || 0,
                // 👤 ইউজার
                totalUsers,
                newUsersToday,
                // 📦 প্রোডাক্ট
                totalProducts,
                lowStockProducts,
                // 🔥 জনপ্রিয় প্রোডাক্ট
                popularProducts: popularProducts.map(p => (Object.assign(Object.assign({}, p), { name: p.name || "Unknown Product" }))),
                // 📋 সাম্প্রতিক অর্ডার
                recentOrders: recentOrders.map(order => {
                    var _a;
                    return ({
                        _id: order._id,
                        trackingId: order.trackingId,
                        customerName: ((_a = order.shippingAddress) === null || _a === void 0 ? void 0 : _a.name) || "Guest",
                        total: order.grandTotal || order.totalPrice || 0,
                        status: order.status,
                        createdAt: order.createdAt,
                    });
                }),
                // 📊 ডেইলি স্ট্যাটস
                dailyStats: last7Days,
            };
        });
    }
}
exports.AnalyticsService = AnalyticsService;
