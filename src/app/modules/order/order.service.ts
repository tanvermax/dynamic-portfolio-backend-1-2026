// order.service.ts
import { TOrder } from "./order.interface";
import { OrderModel } from "./order.model";

const generateTrackingId = () => `EK-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;

const createOrderIntoDB = async (payload: Partial<TOrder>) => {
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

// ✅১. এখানে populate('orderedItems.product') যোগ করা হয়েছে
const getAllOrdersFromDB = async () => {
  const result = await OrderModel.find()
    .populate({
      path: "orderedItems.product",
      select: "name productImages price slug", // প্রোডাক্টের যে যে তথ্য ফ্রন্টএন্ডে লাগবে
    })
    .sort({ createdAt: -1 });
  return result;
};

// ✅২. সিঙ্গেল অর্ডারেও populate করা হয়েছে
const getSingleOrderFromDB = async (id: string) => {
  const result = await OrderModel.findById(id).populate({
    path: "orderedItems.product",
    select: "name productImages price slug",
  });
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