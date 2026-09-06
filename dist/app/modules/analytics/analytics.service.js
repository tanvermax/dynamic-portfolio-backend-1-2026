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
const tracking_model_1 = require("../tracking/tracking.model");
const tracking_interface_1 = require("../tracking/tracking.interface");
const user_model_1 = require("../user/user.model");
const quotation_model_1 = require("../quotation/quotation.model");
const quotation_interface_1 = require("../quotation/quotation.interface");
const getAdminDashboardStats = () => __awaiter(void 0, void 0, void 0, function* () {
    // 1. Pending Shipments Count
    const pendingShipments = yield tracking_model_1.ShipmentTracking.countDocuments({
        currentStatus: {
            $in: [
                tracking_interface_1.ShipmentStatus.ORDER_PLACED,
                tracking_interface_1.ShipmentStatus.PROCESSING,
                tracking_interface_1.ShipmentStatus.DISPATCHED,
                tracking_interface_1.ShipmentStatus.IN_TRANSIT,
            ],
        },
    });
    // 2. Delivered Shipments (Completed Orders)
    const completedShipments = yield tracking_model_1.ShipmentTracking.countDocuments({
        currentStatus: tracking_interface_1.ShipmentStatus.DELIVERED,
    });
    // 3. Total Corporate & Buyer Users
    const totalUsers = yield user_model_1.User.countDocuments({ isDeleted: false });
    // 4. Quotations Stats
    const pendingQuotations = yield quotation_model_1.Quotation.countDocuments({ status: quotation_interface_1.QuotationStatus.PENDING });
    // 5. Total Sales Revenue Aggregation (Calculated from Quotations/Completed Shipments)
    const salesAggregation = yield quotation_model_1.Quotation.aggregate([
        { $match: { status: quotation_interface_1.QuotationStatus.QUOTED } },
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
});
exports.analyticsService = {
    getAdminDashboardStats,
};
