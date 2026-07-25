// order.interface.ts
import { Types } from "mongoose";

export type TOrderStatus = "Pending" | "Paid" | "Shipped" | "Completed" | "Cancelled";
export type TPaymentStatus = "Pending" | "Success" | "Failed";
export type TShippingArea = "inside" | "outside";

export interface TOrderItem {
  _id?: Types.ObjectId | string;
  product:  string; // Mongoose ObjectId
  productName: string; // ✅ প্রোডাক্টের নাম
  productImage?: string; // ✅ প্রোডাক্টের ছবি
  category?: string; // ✅ ক্যাটাগরি
  quantity: number;
  price: number;
  size: string;
  color?: string; // ✅ রং
}

export interface TOrder {
  userId?: Types.ObjectId | string;
  email?: string;
  orderedItems: TOrderItem[];
  totalPrice: number;
  grandTotal: number;
  trackingId?: string;
  status: TOrderStatus;
  courierName?: string;
  paymentStatus: TPaymentStatus;
  transactionId?: string;
  shippingAddress: {
    name: string;
    address: string;
    phone: number;
    shippingArea: TShippingArea;
  };
   createdAt?: Date;
  updatedAt?: Date;
}