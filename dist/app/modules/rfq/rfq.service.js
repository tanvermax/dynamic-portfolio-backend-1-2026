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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.rfqService = void 0;
// src/modules/rfq/rfq.service.ts
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const AppError_1 = __importDefault(require("../../errorHelper/AppError"));
const rfq_interface_1 = require("./rfq.interface");
const rfq_model_1 = require("./rfq.model");
// 📝 Create RFQ
const createRFQ = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield rfq_model_1.RFQ.create(payload);
    return result;
});
// 📋 Get all RFQs (Admin)
const getAllRFQs = (...args_1) => __awaiter(void 0, [...args_1], void 0, function* (query = {}) {
    const { status, priority, industry, search } = query;
    const filter = {};
    if (status)
        filter.status = status;
    if (priority)
        filter.priority = priority;
    if (industry)
        filter.industry = industry;
    if (search) {
        filter.$or = [
            { companyName: { $regex: search, $options: "i" } },
            { workEmail: { $regex: search, $options: "i" } },
            { rfqNumber: { $regex: search, $options: "i" } },
        ];
    }
    const result = yield rfq_model_1.RFQ.find(filter)
        .sort({ createdAt: -1 })
        .populate("quotationId", "quotationNumber total grandTotal status");
    return result;
});
// 👤 Get RFQs by user (Customer)
const getUserRFQs = (email) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield rfq_model_1.RFQ.find({ workEmail: email })
        .sort({ createdAt: -1 })
        .populate("quotationId", "quotationNumber total grandTotal status");
    return result;
});
// 🔍 Get single RFQ by ID
const getRFQById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield rfq_model_1.RFQ.findById(id)
        .populate("quotationId", "quotationNumber total grandTotal status items validUntil");
    if (!result) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "RFQ not found");
    }
    return result;
});
// 📊 Get RFQ statistics (Admin Dashboard)
const getRFQStats = () => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const total = yield rfq_model_1.RFQ.countDocuments();
    const pending = yield rfq_model_1.RFQ.countDocuments({ status: rfq_interface_1.RFQStatus.PENDING });
    const underReview = yield rfq_model_1.RFQ.countDocuments({ status: rfq_interface_1.RFQStatus.UNDER_REVIEW });
    const approved = yield rfq_model_1.RFQ.countDocuments({ status: rfq_interface_1.RFQStatus.APPROVED });
    const rejected = yield rfq_model_1.RFQ.countDocuments({ status: rfq_interface_1.RFQStatus.REJECTED });
    const quoted = yield rfq_model_1.RFQ.countDocuments({ status: rfq_interface_1.RFQStatus.QUOTED });
    const converted = yield rfq_model_1.RFQ.countDocuments({ status: rfq_interface_1.RFQStatus.CONVERTED_TO_ORDER });
    // Total estimated value (sum of all RFQs)
    const totalValue = yield rfq_model_1.RFQ.aggregate([
        { $match: { status: { $ne: rfq_interface_1.RFQStatus.REJECTED } } },
        {
            $group: {
                _id: null,
                total: { $sum: "$quotedPrice" },
            },
        },
    ]);
    return {
        total,
        pending,
        underReview,
        approved,
        rejected,
        quoted,
        converted,
        totalValue: ((_a = totalValue[0]) === null || _a === void 0 ? void 0 : _a.total) || 0,
        conversionRate: total > 0 ? Math.round((converted / total) * 100) : 0,
    };
});
// ✅ Update RFQ status (Admin)
const updateRFQStatus = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const rfq = yield rfq_model_1.RFQ.findById(id);
    if (!rfq) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "RFQ not found");
    }
    rfq.status = payload.status;
    if (payload.adminNote)
        rfq.adminNote = payload.adminNote;
    if (payload.quotedPrice)
        rfq.quotedPrice = payload.quotedPrice;
    yield rfq.save();
    return rfq;
});
// 🔗 Link Quotation to RFQ
const linkQuotationToRFQ = (rfqId, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const rfq = yield rfq_model_1.RFQ.findById(rfqId);
    if (!rfq) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "RFQ not found");
    }
    rfq.quotationId = payload.quotationId;
    rfq.quotedPrice = payload.quotedPrice;
    rfq.status = rfq_interface_1.RFQStatus.QUOTED;
    yield rfq.save();
    return rfq;
});
// 🗑️ Delete RFQ (Admin)
const deleteRFQ = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const rfq = yield rfq_model_1.RFQ.findByIdAndDelete(id);
    if (!rfq) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "RFQ not found");
    }
    return rfq;
});
// src/modules/rfq/rfq.service.ts
// 📊 Get RFQ Analytics
const getRFQAnalytics = (dateRange) => __awaiter(void 0, void 0, void 0, function* () {
    // 🔥 Date Range Calculation
    const now = new Date();
    let startDate = new Date();
    switch (dateRange) {
        case "last7days":
            startDate.setDate(now.getDate() - 7);
            break;
        case "last30days":
            startDate.setDate(now.getDate() - 30);
            break;
        case "last90days":
            startDate.setDate(now.getDate() - 90);
            break;
        case "lastyear":
            startDate.setFullYear(now.getFullYear() - 1);
            break;
        default:
            startDate.setDate(now.getDate() - 30);
    }
    // 🔥 1. OVERVIEW STATS
    const allRFQs = yield rfq_model_1.RFQ.find({
        createdAt: { $gte: startDate },
    });
    const totalRFQs = allRFQs.length;
    const totalValue = allRFQs.reduce((sum, r) => sum + (r.quotedPrice || 0), 0);
    const averageValue = totalRFQs > 0 ? totalValue / totalRFQs : 0;
    const pendingCount = allRFQs.filter((r) => r.status === rfq_interface_1.RFQStatus.PENDING).length;
    const approvedCount = allRFQs.filter((r) => r.status === rfq_interface_1.RFQStatus.APPROVED).length;
    const rejectedCount = allRFQs.filter((r) => r.status === rfq_interface_1.RFQStatus.REJECTED).length;
    const quotedCount = allRFQs.filter((r) => r.status === rfq_interface_1.RFQStatus.QUOTED).length;
    const convertedCount = allRFQs.filter((r) => r.status === rfq_interface_1.RFQStatus.CONVERTED_TO_ORDER).length;
    const underReviewCount = allRFQs.filter((r) => r.status === rfq_interface_1.RFQStatus.UNDER_REVIEW).length;
    const conversionRate = totalRFQs > 0 ? Math.round((convertedCount / totalRFQs) * 100) : 0;
    // 🔥 Avg Response Time (Approved/Rejected RFQs এর updatedAt - createdAt)
    const respondedRFQs = allRFQs.filter((r) => r.status !== rfq_interface_1.RFQStatus.PENDING && r.status !== rfq_interface_1.RFQStatus.UNDER_REVIEW);
    const avgResponseTime = respondedRFQs.length > 0
        ? Math.round(respondedRFQs.reduce((sum, r) => {
            const created = new Date(r.createdAt).getTime();
            const updated = new Date(r.updatedAt).getTime();
            return sum + (updated - created) / (1000 * 60 * 60); // hours
        }, 0) / respondedRFQs.length)
        : 0;
    // 🔥 2. DAILY TRENDS
    const dailyMap = new Map();
    allRFQs.forEach((r) => {
        const date = new Date(r.createdAt).toISOString().split("T")[0];
        if (!dailyMap.has(date)) {
            dailyMap.set(date, { date, count: 0, value: 0 });
        }
        const entry = dailyMap.get(date);
        entry.count += 1;
        entry.value += r.quotedPrice || 0;
    });
    const daily = Array.from(dailyMap.values()).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    // 🔥 3. MONTHLY TRENDS
    const monthlyMap = new Map();
    allRFQs.forEach((r) => {
        const month = new Date(r.createdAt).toLocaleString("en-US", {
            month: "short",
        });
        if (!monthlyMap.has(month)) {
            monthlyMap.set(month, { month, count: 0, value: 0 });
        }
        const entry = monthlyMap.get(month);
        entry.count += 1;
        entry.value += r.quotedPrice || 0;
    });
    const monthly = Array.from(monthlyMap.values());
    // 🔥 4. BY STATUS
    const byStatus = [
        { name: "PENDING", count: pendingCount, value: 0 },
        { name: "UNDER_REVIEW", count: underReviewCount, value: 0 },
        { name: "APPROVED", count: approvedCount, value: 0 },
        { name: "REJECTED", count: rejectedCount, value: 0 },
        { name: "QUOTED", count: quotedCount, value: 0 },
        { name: "CONVERTED_TO_ORDER", count: convertedCount, value: 0 },
    ];
    // 🔥 5. BY PRIORITY
    const priorityMap = new Map();
    allRFQs.forEach((r) => {
        if (!priorityMap.has(r.priority)) {
            priorityMap.set(r.priority, { name: r.priority, count: 0, value: 0 });
        }
        const entry = priorityMap.get(r.priority);
        entry.count += 1;
        entry.value += r.quotedPrice || 0;
    });
    const byPriority = Array.from(priorityMap.values());
    // 🔥 6. BY INDUSTRY (Category)
    const industryMap = new Map();
    allRFQs.forEach((r) => {
        if (!industryMap.has(r.industry)) {
            industryMap.set(r.industry, { name: r.industry, count: 0, value: 0 });
        }
        const entry = industryMap.get(r.industry);
        entry.count += 1;
        entry.value += r.quotedPrice || 0;
    });
    const byCategory = Array.from(industryMap.values());
    // 🔥 7. BY CUSTOMER
    const customerMap = new Map();
    allRFQs.forEach((r) => {
        if (!customerMap.has(r.companyName)) {
            customerMap.set(r.companyName, {
                name: r.companyName,
                count: 0,
                value: 0,
                converted: 0,
            });
        }
        const entry = customerMap.get(r.companyName);
        entry.count += 1;
        entry.value += r.quotedPrice || 0;
        if (r.status === rfq_interface_1.RFQStatus.CONVERTED_TO_ORDER) {
            entry.converted += 1;
        }
    });
    const byCustomer = Array.from(customerMap.values())
        .map((c) => (Object.assign(Object.assign({}, c), { conversion: c.count > 0 ? Math.round((c.converted / c.count) * 100) : 0 })))
        .sort((a, b) => b.count - a.count)
        .slice(0, 10);
    // 🔥 8. RECENT ACTIVITIES
    const recentActivities = yield rfq_model_1.RFQ.find()
        .sort({ updatedAt: -1 })
        .limit(10)
        .select("rfqNumber companyName status quotedPrice updatedAt");
    return {
        overview: {
            totalRFQs,
            totalValue,
            averageValue,
            conversionRate,
            avgResponseTime,
            pendingCount,
            approvedCount,
            rejectedCount,
            quotedCount,
            convertedCount,
        },
        trends: {
            daily,
            monthly,
            weekly: [], // Simplified
        },
        performance: {
            byCategory,
            byPriority,
            byStatus,
            byCustomer,
            byProduct: [], // Simplified
        },
        metrics: {
            responseTimeDistribution: [],
            conversionByValue: [],
            monthlyGrowth: [],
        },
        recentActivities: recentActivities.map((r) => ({
            id: r._id,
            rfqNumber: r.rfqNumber,
            customer: r.companyName,
            action: r.status,
            status: r.status,
            amount: r.quotedPrice || 0,
            date: r.updatedAt,
        })),
    };
});
exports.rfqService = {
    createRFQ,
    getRFQAnalytics,
    getAllRFQs,
    getUserRFQs,
    getRFQById,
    getRFQStats,
    updateRFQStatus,
    linkQuotationToRFQ,
    deleteRFQ,
};
