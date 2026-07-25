// src/modules/analytics/analytics.interface.ts
export interface IDashboardStats {
  totalOrders: number;
  pendingOrders: number;
  completedOrders: number;
  cancelledOrders: number;
  totalRevenue: number;
  todayRevenue: number;
  totalUsers: number;
  newUsersToday: number;
  totalProducts: number;
  lowStockProducts: number;
  popularProducts: {
    _id: string;
    name: string;
    totalSold: number;
    revenue: number;
  }[];
  recentOrders: {
    _id: string;
    trackingId: string;
    customerName: string;
    total: number;
    status: string;
    createdAt: Date;
  }[];
  dailyStats: {
    date: string;
    orders: number;
    revenue: number;
    newUsers: number;
  }[];
}