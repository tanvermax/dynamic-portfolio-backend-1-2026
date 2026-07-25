// order.service.ts
import { sendAdminNotification, sendOrderConfirmation } from "../../utils/sendEmail";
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

  console.log("📦 Creating order:", orderData);

  const result = await OrderModel.create(orderData);

  // ✅ অর্ডার তৈরি হওয়ার পর ইমেইল পাঠান
  try {
    // ✅ ১. ইউজারকে কনফার্মেশন ইমেইল
    await sendOrderConfirmation(result);
    console.log("✅ User confirmation email sent");

    // ✅ ২. অ্যাডমিনকে নোটিফিকেশন ইমেইল
    await sendAdminNotification(result);
    console.log("✅ Admin notification email sent");
  } catch (emailError) {
    console.error("❌ Email sending failed:", emailError);
    // ইমেইল ফেল করলেও অর্ডার তৈরি হবে
  }

  return result;
};


const getAllOrdersFromDB = async () => {
  const result = await OrderModel.find()
    .sort({ createdAt: -1 });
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