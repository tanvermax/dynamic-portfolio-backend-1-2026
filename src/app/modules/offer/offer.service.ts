
import { IOffer, IOfferProduct } from "./offer.interface";
import { Offer } from "./offer.model";
import AppError from "../../errorHelper/AppError";
import { StatusCodes } from "http-status-codes";

// ✅ অফার তৈরি
const createOffer = async (payload: IOffer): Promise<IOffer> => {
  // ✅ স্লাগ চেক
  const existingOffer = await Offer.findOne({ slug: payload.slug });
  if (existingOffer) {
    throw new AppError(StatusCodes.CONFLICT, "এই স্লাগে ইতিমধ্যে অফার আছে");
  }

  // ✅ ডেটা ভ্যালিডেশন
  if (payload.products.length < 2) {
    throw new AppError(StatusCodes.BAD_REQUEST, "কমপক্ষে ২টি প্রোডাক্ট প্রয়োজন");
  }

  if (new Date(payload.startDate) > new Date(payload.endDate)) {
    throw new AppError(StatusCodes.BAD_REQUEST, "শুরুর তারিখ শেষের তারিখের আগে হতে হবে");
  }

  const offer = await Offer.create(payload);
  return offer;
};

// ✅ সব অফার
const getAllOffers = async (query: Record<string, string> = {}) => {
  const { isActive, page, limit } = query;

  const filter: any = {};
  if (isActive) {
    filter.isActive = isActive === "true";
  }

  const pageNum = parseInt(page as string) || 1;
  const limitNum = parseInt(limit as string) || 20;
  const skip = (pageNum - 1) * limitNum;

  const offers = await Offer.find(filter)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limitNum);

  const total = await Offer.countDocuments(filter);

  return {
    data: offers,
    meta: {
      total,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(total / limitNum),
    },
  };
};

// ✅ স্লাগ দিয়ে অফার
const getOfferBySlug = async (slug: string): Promise<IOffer | null> => {
  // ✅ স্লাগ ভ্যালিডেশন
  if (!slug || slug === "undefined") {
    throw new AppError(StatusCodes.BAD_REQUEST, "স্লাগ প্রয়োজন");
  }
  
  const offer = await Offer.findOne({ slug, isActive: true });

  if (!offer) {
    throw new AppError(StatusCodes.NOT_FOUND, "অফারটি পাওয়া যায়নি");
  }

  // ✅ অফার এক্সপায়ার চেক
  if (new Date() > new Date(offer.endDate)) {
    offer.isActive = false;
    await offer.save();
    throw new AppError(StatusCodes.GONE, "অফারটির মেয়াদ শেষ হয়ে গেছে");
  }

  return offer;
};

// ✅ আইডি দিয়ে অফার
const getOfferById = async (id: string): Promise<IOffer | null> => {
  const offer = await Offer.findById(id);
  if (!offer) {
    throw new AppError(StatusCodes.NOT_FOUND, "অফারটি পাওয়া যায়নি");
  }
  return offer;
};

// ✅ অফার আপডেট
const updateOffer = async (
  id: string,
  payload: Partial<IOffer>
): Promise<IOffer | null> => {
  const offer = await Offer.findById(id);
  if (!offer) {
    throw new AppError(StatusCodes.NOT_FOUND, "অফারটি পাওয়া যায়নি");
  }

  // ✅ স্লাগ ডুপ্লিকেট চেক
  if (payload.slug) {
    const existingOffer = await Offer.findOne({
      slug: payload.slug,
      _id: { $ne: id },
    });
    if (existingOffer) {
      throw new AppError(StatusCodes.CONFLICT, "এই স্লাগে ইতিমধ্যে অফার আছে");
    }
  }

  // ✅ ডেটা ভ্যালিডেশন
  if (payload.startDate && payload.endDate) {
    if (new Date(payload.startDate) > new Date(payload.endDate)) {
      throw new AppError(
        StatusCodes.BAD_REQUEST,
        "শুরুর তারিখ শেষের তারিখের আগে হতে হবে"
      );
    }
  }

  const updatedOffer = await Offer.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });

  return updatedOffer;
};

// ✅ অফার ডিলিট
const deleteOffer = async (id: string): Promise<IOffer | null> => {
  const offer = await Offer.findById(id);
  if (!offer) {
    throw new AppError(StatusCodes.NOT_FOUND, "অফারটি পাওয়া যায়নি");
  }

  await Offer.findByIdAndDelete(id);
  return offer;
};

// ✅ অ্যাক্টিভ অফার চেক (ব্যাচ প্রসেসিং)
const checkExpiredOffers = async (): Promise<void> => {
  const now = new Date();
  await Offer.updateMany(
    { endDate: { $lt: now }, isActive: true },
    { isActive: false }
  );
};

export const OfferService = {
  createOffer,
  getAllOffers,
  getOfferBySlug,
  getOfferById,
  updateOffer,
  deleteOffer,
  checkExpiredOffers,
};