// src/modules/analytics/analytics.service.ts

import { OrderModel } from "../modules/order/order.model";
import { Trouser } from "../modules/product/trouser/trouser.model";
import { User } from "../modules/user/user.model";

export class AnalyticsService {
  // ✅ ড্যাশবোর্ডের সব স্ট্যাটিসটিক্স
  static async getDashboardStats() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    // 📦 ১. অর্ডার সম্পর্কিত ডেটা
    const [totalOrders, pendingOrders, completedOrders, cancelledOrders, todayOrders] = await Promise.all([
      OrderModel.countDocuments(),
      OrderModel.countDocuments({ status: "Pending" }),
      OrderModel.countDocuments({ status: "Completed" }),
      OrderModel.countDocuments({ status: "Cancelled" }),
      OrderModel.countDocuments({ createdAt: { $gte: today, $lt: tomorrow } }),
    ]);

    // 💰 ২. রেভিনিউ
    const [totalRevenueResult, todayRevenueResult] = await Promise.all([
      OrderModel.aggregate([
        { $match: { status: { $in: ["Completed", "Shipped"] } } },
        { $group: { _id: null, total: { $sum: "$grandTotal" } } }
      ]),
      OrderModel.aggregate([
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
    const [totalUsers, newUsersToday] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ createdAt: { $gte: today, $lt: tomorrow } }),
    ]);

    // 📦 ৪. প্রোডাক্ট সম্পর্কিত ডেটা
    const [totalProducts, lowStockProducts] = await Promise.all([
      Trouser.countDocuments(),
      Trouser.countDocuments({ stock: { $lt: 10, $gt: 0 } }),
    ]);

    // 🔥 ৫. জনপ্রিয় প্রোডাক্ট (শীর্ষ ৫)
    const popularProducts = await OrderModel.aggregate([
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
    const recentOrders = await OrderModel.find()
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

      const [orders, revenue, newUsers] = await Promise.all([
        OrderModel.countDocuments({ 
          createdAt: { $gte: date, $lt: nextDate } 
        }),
        OrderModel.aggregate([
          { 
            $match: { 
              status: { $in: ["Completed", "Shipped"] },
              createdAt: { $gte: date, $lt: nextDate } 
            } 
          },
          { $group: { _id: null, total: { $sum: "$grandTotal" } } }
        ]),
        User.countDocuments({ 
          createdAt: { $gte: date, $lt: nextDate } 
        }),
      ]);

      last7Days.push({
        date: date.toLocaleDateString("bn"),
        orders,
        revenue: revenue[0]?.total || 0,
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
      totalRevenue: totalRevenueResult[0]?.total || 0,
      todayRevenue: todayRevenueResult[0]?.total || 0,
      
      // 👤 ইউজার
      totalUsers,
      newUsersToday,
      
      // 📦 প্রোডাক্ট
      totalProducts,
      lowStockProducts,
      
      // 🔥 জনপ্রিয় প্রোডাক্ট
      popularProducts: popularProducts.map(p => ({
        ...p,
        name: p.name || "Unknown Product",
      })),
      
      // 📋 সাম্প্রতিক অর্ডার
      recentOrders: recentOrders.map(order => ({
        _id: order._id,
        trackingId: order.trackingId,
        customerName: order.shippingAddress?.name || "Guest",
        total: order.grandTotal || order.totalPrice || 0,
        status: order.status,
        createdAt: order.createdAt,
      })),
      
      // 📊 ডেইলি স্ট্যাটস
      dailyStats: last7Days,
    };
  }
}