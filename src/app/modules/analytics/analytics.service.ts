import { ShipmentTracking } from "../tracking/tracking.model";
import { ShipmentStatus } from "../tracking/tracking.interface";
import { User } from "../user/user.model";
import { Quotation } from "../quotation/quotation.model";
import { QuotationStatus } from "../quotation/quotation.interface";

const getAdminDashboardStats = async () => {
  // 1. Pending Shipments Count
  const pendingShipments = await ShipmentTracking.countDocuments({
    currentStatus: {
      $in: [
        ShipmentStatus.ORDER_PLACED,
        ShipmentStatus.PROCESSING,
        ShipmentStatus.DISPATCHED,
        ShipmentStatus.IN_TRANSIT,
      ],
    },
  });

  // 2. Delivered Shipments (Completed Orders)
  const completedShipments = await ShipmentTracking.countDocuments({
    currentStatus: ShipmentStatus.DELIVERED,
  });

  // 3. Total Corporate & Buyer Users
  const totalUsers = await User.countDocuments({ isDeleted: false });

  // 4. Quotations Stats
  const pendingQuotations = await Quotation.countDocuments({ status: QuotationStatus.PENDING });
  
  // 5. Total Sales Revenue Aggregation (Calculated from Quotations/Completed Shipments)
  const salesAggregation = await Quotation.aggregate([
    { $match: { status: QuotationStatus.QUOTED } },
    { $group: { _id: null, totalSalesRevenue: { $sum: "$offeredPrice" } } },
  ]);

  const totalSalesRevenue = salesAggregation.length > 0 ? salesAggregation[0].totalSalesRevenue : 0;

  return {
    overview: {
      totalSalesRevenue,
      pendingShipments,
      completedShipments,
      totalUsers,
      pendingQuotations,
    },
  };
};

export const analyticsService = {
  getAdminDashboardStats,
};