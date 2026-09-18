// src/modules/rfq/rfq.service.ts
import httpStatus from "http-status-codes";
import AppError from "../../errorHelper/AppError";
import { IRFQ, RFQStatus } from "./rfq.interface";
import { RFQ } from "./rfq.model";

// 📝 Create RFQ
const createRFQ = async (payload: Partial<IRFQ>) => {
  const result = await RFQ.create(payload);
  return result;
};

// 📋 Get all RFQs (Admin)
const getAllRFQs = async (query: any = {}) => {
  const { status, priority, industry, search } = query;
  
  const filter: any = {};
  
  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  if (industry) filter.industry = industry;
  
  if (search) {
    filter.$or = [
      { companyName: { $regex: search, $options: "i" } },
      { workEmail: { $regex: search, $options: "i" } },
      { rfqNumber: { $regex: search, $options: "i" } },
    ];
  }
  
  const result = await RFQ.find(filter)
    .sort({ createdAt: -1 })
    .populate("quotationId", "quotationNumber total grandTotal status");
  
  return result;
};

// 👤 Get RFQs by user (Customer)
const getUserRFQs = async (email: string) => {
  const result = await RFQ.find({ workEmail: email })
    .sort({ createdAt: -1 })
    .populate("quotationId", "quotationNumber total grandTotal status");
  
  return result;
};

// 🔍 Get single RFQ by ID
const getRFQById = async (id: string) => {
  const result = await RFQ.findById(id)
    .populate("quotationId", "quotationNumber total grandTotal status items validUntil");
  
  if (!result) {
    throw new AppError(httpStatus.NOT_FOUND, "RFQ not found");
  }
  
  return result;
};

// 📊 Get RFQ statistics (Admin Dashboard)
const getRFQStats = async () => {
  const total = await RFQ.countDocuments();
  const pending = await RFQ.countDocuments({ status: RFQStatus.PENDING });
  const underReview = await RFQ.countDocuments({ status: RFQStatus.UNDER_REVIEW });
  const approved = await RFQ.countDocuments({ status: RFQStatus.APPROVED });
  const rejected = await RFQ.countDocuments({ status: RFQStatus.REJECTED });
  const quoted = await RFQ.countDocuments({ status: RFQStatus.QUOTED });
  const converted = await RFQ.countDocuments({ status: RFQStatus.CONVERTED_TO_ORDER });
  
  // Total estimated value (sum of all RFQs)
  const totalValue = await RFQ.aggregate([
    { $match: { status: { $ne: RFQStatus.REJECTED } } },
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
    totalValue: totalValue[0]?.total || 0,
    conversionRate: total > 0 ? Math.round((converted / total) * 100) : 0,
  };
};

// ✅ Update RFQ status (Admin)
const updateRFQStatus = async (
  id: string,
  payload: { status: RFQStatus; adminNote?: string; quotedPrice?: number }
) => {
  const rfq = await RFQ.findById(id);
  if (!rfq) {
    throw new AppError(httpStatus.NOT_FOUND, "RFQ not found");
  }
  
  rfq.status = payload.status;
  if (payload.adminNote) rfq.adminNote = payload.adminNote;
  if (payload.quotedPrice) rfq.quotedPrice = payload.quotedPrice;
  
  await rfq.save();
  return rfq;
};

// 🔗 Link Quotation to RFQ
const linkQuotationToRFQ = async (
  rfqId: string,
  payload: { quotationId: string; quotedPrice: number }
) => {
  const rfq = await RFQ.findById(rfqId);
  if (!rfq) {
    throw new AppError(httpStatus.NOT_FOUND, "RFQ not found");
  }
  
  rfq.quotationId = payload.quotationId as any;
  rfq.quotedPrice = payload.quotedPrice;
  rfq.status = RFQStatus.QUOTED;
  
  await rfq.save();
  return rfq;
};

// 🗑️ Delete RFQ (Admin)
const deleteRFQ = async (id: string) => {
  const rfq = await RFQ.findByIdAndDelete(id);
  if (!rfq) {
    throw new AppError(httpStatus.NOT_FOUND, "RFQ not found");
  }
  return rfq;
};
// src/modules/rfq/rfq.service.ts

// 📊 Get RFQ Analytics
const getRFQAnalytics = async (dateRange: string) => {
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
  const allRFQs = await RFQ.find({
    createdAt: { $gte: startDate },
  });

  const totalRFQs = allRFQs.length;
  const totalValue = allRFQs.reduce((sum, r) => sum + (r.quotedPrice || 0), 0);
  const averageValue = totalRFQs > 0 ? totalValue / totalRFQs : 0;

  const pendingCount = allRFQs.filter((r) => r.status === RFQStatus.PENDING).length;
  const approvedCount = allRFQs.filter((r) => r.status === RFQStatus.APPROVED).length;
  const rejectedCount = allRFQs.filter((r) => r.status === RFQStatus.REJECTED).length;
  const quotedCount = allRFQs.filter((r) => r.status === RFQStatus.QUOTED).length;
  const convertedCount = allRFQs.filter(
    (r) => r.status === RFQStatus.CONVERTED_TO_ORDER
  ).length;
  const underReviewCount = allRFQs.filter(
    (r) => r.status === RFQStatus.UNDER_REVIEW
  ).length;

  const conversionRate =
    totalRFQs > 0 ? Math.round((convertedCount / totalRFQs) * 100) : 0;

  // 🔥 Avg Response Time (Approved/Rejected RFQs এর updatedAt - createdAt)
  const respondedRFQs = allRFQs.filter(
    (r) => r.status !== RFQStatus.PENDING && r.status !== RFQStatus.UNDER_REVIEW
  );
  const avgResponseTime =
    respondedRFQs.length > 0
      ? Math.round(
          respondedRFQs.reduce((sum, r) => {
            const created = new Date(r.createdAt!).getTime();
            const updated = new Date(r.updatedAt!).getTime();
            return sum + (updated - created) / (1000 * 60 * 60); // hours
          }, 0) / respondedRFQs.length
        )
      : 0;

  // 🔥 2. DAILY TRENDS
  const dailyMap = new Map();
  allRFQs.forEach((r) => {
    const date = new Date(r.createdAt!).toISOString().split("T")[0];
    if (!dailyMap.has(date)) {
      dailyMap.set(date, { date, count: 0, value: 0 });
    }
    const entry = dailyMap.get(date);
    entry.count += 1;
    entry.value += r.quotedPrice || 0;
  });
  const daily = Array.from(dailyMap.values()).sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  // 🔥 3. MONTHLY TRENDS
  const monthlyMap = new Map();
  allRFQs.forEach((r) => {
    const month = new Date(r.createdAt!).toLocaleString("en-US", {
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
    if (r.status === RFQStatus.CONVERTED_TO_ORDER) {
      entry.converted += 1;
    }
  });
  const byCustomer = Array.from(customerMap.values())
    .map((c) => ({
      ...c,
      conversion: c.count > 0 ? Math.round((c.converted / c.count) * 100) : 0,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  // 🔥 8. RECENT ACTIVITIES
  const recentActivities = await RFQ.find()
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
};


export const rfqService = {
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