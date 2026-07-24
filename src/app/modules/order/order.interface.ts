// order.interface.ts
import { Types } from "mongoose";

export type TOrderStatus = "Pending" | "Paid" | "Shipped" | "Completed" | "Cancelled";
export type TPaymentStatus = "Pending" | "Success" | "Failed";
export type TShippingArea = "inside" | "outside";

export interface TOrderItem {
  _id?: Types.ObjectId | string;
  // Populate হওয়ার পর product সরাসরি Object হতে পারে
  product: {
    _id: string;
    name: string;
    productImages: string[];
    price: number;
    slug?: string;
  } | Types.ObjectId | string;
  quantity: number;
  price: number;
  size: string;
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
}