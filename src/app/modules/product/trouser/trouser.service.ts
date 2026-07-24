// trouser.service.ts
import httpStatus from "http-status-codes";
import { ITrouser } from "./trouser.interface";
import { Trouser } from "./trouser.model";
import AppError from "../../../errorHelper/AppError";
import { deleteImageForCloudinary } from "../../../config/cloudinary.config";

const createTrouser = async (payload: ITrouser) => {
  // ✅ ক্যাটাগরি চেক করুন
  console.log("📦 Service received category:", payload.category);
  
  // ✅ Slug Generate
  const baseSlug = payload.name.toLowerCase().replace(/[^a-z0-9]/g, "-");
  let counter = 0;
  let slug = `${baseSlug}-${payload.category.toLowerCase() || "trouser"}`; // ✅ ক্যাটাগরি অনুযায়ী স্লাগ
  while (await Trouser.exists({ slug })) {
    slug = `${baseSlug}-${payload.category.toLowerCase() || "trouser"}-${counter++}`;
  }
  payload.slug = slug;

  // ✅ ক্যাটাগরি ফিল্ডটি আছে কিনা চেক করুন
  if (!payload.category) {
    payload.category = "Trouser"; // যদি না থাকে ডিফল্ট সেট করুন
  }

  const trouser = await Trouser.create(payload);
  return trouser;
};

const getAllTrousers = async (query: Record<string, string>) => {
  const { page, limit, search, category, ...filterQuery } = query; // ✅ category যোগ করুন
  
  const filter: any = {};
  
  // ✅ Category Filter (এখন category অনুযায়ী ফিল্টার করবে)
  if (category) {
    filter.category = category;
  }
  
  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: "i" } },
      { category: { $regex: search, $options: "i" } },
    ];
  }
  
  if (filterQuery.isActive) {
    filter.isActive = filterQuery.isActive === "true";
  }

  const pageNum = parseInt(page as string) || 1;
  const limitNum = parseInt(limit as string) || 10;
  const skip = (pageNum - 1) * limitNum;

  const trousers = await Trouser.find(filter)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limitNum);

  const total = await Trouser.countDocuments(filter);

  return {
    data: trousers,
    meta: {
      total,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(total / limitNum),
    },
  };
};

// ✅ নতুন: ক্যাটাগরি ভিত্তিক সব প্রোডাক্ট আনা
const getTrousersByCategory = async (category: string) => {
  const trousers = await Trouser.find({ 
    category: { $regex: new RegExp(`^${category}$`, 'i') }, // ✅ case-insensitive
    isActive: true 
  }).sort({ createdAt: -1 });
  
  return trousers;
};

// ✅ নতুন: সব ক্যাটাগরির তালিকা
const getAllCategories = async () => {
  const categories = await Trouser.distinct('category');
  return categories;
};

// ✅ ID দিয়ে প্রোডাক্ট খুঁজুন
const getTrouserDetails = async (id: string) => {
  const trouser = await Trouser.findById(id);
  if (!trouser) {
    throw new AppError(httpStatus.NOT_FOUND, "Trouser not found!");
  }
  return trouser;
};

// ✅ NEW: Slug দিয়ে প্রোডাক্ট খুঁজুন
const getTrouserBySlug = async (slug: string) => {
  const trouser = await Trouser.findOne({ slug, isActive: true });
  if (!trouser) {
    throw new AppError(httpStatus.NOT_FOUND, "Trouser not found with this slug!");
  }
  return trouser;
};

const updateTrouser = async (id: string, payload: Partial<ITrouser>) => {
  const isTrouserExist = await Trouser.findById(id);
  if (!isTrouserExist) {
    throw new AppError(httpStatus.NOT_FOUND, "Trouser not found!");
  }

  // Update slug if name changes
  if (payload.name) {
    const baseSlug = payload.name.toLowerCase().replace(/[^a-z0-9]/g, "-");
    let counter = 0;
    let slug = `${baseSlug}-trouser`;
    while (await Trouser.exists({ slug, _id: { $ne: id } })) {
      slug = `${baseSlug}-trouser-${counter++}`;
    }
    payload.slug = slug;
  }

  const updatedTrouser = await Trouser.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });

  return updatedTrouser;
};

const deleteTrouser = async (id: string) => {
  const trouser = await Trouser.findById(id);
  if (!trouser) {
    throw new AppError(httpStatus.NOT_FOUND, "Trouser not found!");
  }

  // Delete images from Cloudinary if needed
  if (trouser.productImages && trouser.productImages.length > 0) {
    for (const imgUrl of trouser.productImages) {
      await deleteImageForCloudinary(imgUrl);
    }
  }
  if (trouser.sizeChartImage) {
    await deleteImageForCloudinary(trouser.sizeChartImage);
  }

  await Trouser.findByIdAndDelete(id);
  return null;
};

export const trouserService = {
  createTrouser,
  getAllTrousers,
  getTrousersByCategory, // ✅ নতুন
  getAllCategories,      // ✅ নতুন
  getTrouserDetails,
  getTrouserBySlug,
  updateTrouser,
  deleteTrouser,
};