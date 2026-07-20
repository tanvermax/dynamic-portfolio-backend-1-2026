import { TOrder } from "./order.interface";
import { OrderModel } from "./order.model";


// অর্ডার আইডি বা ট্র্যাকিং আইডি জেনারেট করার একটি সিম্পল ইউটিলিটি
const generateTrackingId = () => `EK-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;

const createOrderIntoDB = async (payload: Partial<TOrder>) => {
  // ফ্রন্টএন্ড থেকে আসা ডেটার উপর ভিত্তি করে ট্র্যাকিং আইডি এবং প্রাথমিক স্ট্যাটাস ক্যালকুলেট করা
  const trackingId = generateTrackingId();
  
  const orderData = {
    ...payload,
    trackingId,
    status: "Pending",
    paymentStatus: "Pending",
  };

  const result = await OrderModel.create(orderData);
  return result;
};

const getAllOrdersFromDB = async () => {
  // সাম্প্রতিক অর্ডারগুলো আগে দেখানোর জন্য createdAt: -1 ইনডেক্স ব্যবহার করা হয়েছে
  const result = await OrderModel.find().sort({ createdAt: -1 });
  return result;
};

const getSingleOrderFromDB = async (id: string) => {
  const result = await OrderModel.findById(id);
  return result;
};

const updateOrderInDB = async (id: string, payload: Partial<TOrder>) => {
  const result = await OrderModel.findByIdAndUpdate(
    id,
    { $set: payload },
    { new: true, runValidators: true }
  );
  return result;
};

const deleteOrderFromDB = async (id: string) => {
  const result = await OrderModel.findByIdAndDelete(id);
  return result;
};

export const OrderService = {
  createOrderIntoDB,
  getAllOrdersFromDB,
  getSingleOrderFromDB,
  updateOrderInDB,
  deleteOrderFromDB,
};