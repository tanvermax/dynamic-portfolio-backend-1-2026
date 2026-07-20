import { Types } from "mongoose";

export type TOrderStatus = "Pending" | "Paid" | "Shipped" | "Completed" | "Cancelled";
export type TPaymentStatus = "Pending" | "Success" | "Failed";
export type TShippingArea = "inside" | "outside";

export interface TOrderItem {
  _id?: Types.ObjectId | string;
  product: Types.ObjectId | string; // Alldata বা Product কালেকশনের রেফারেন্স আইডি
  quantity: number;
  price: number;
  size: string;
}

export interface TOrder {
  userId?: Types.ObjectId | string; // গেস্ট চেকআউটের জন্য অপশনাল, লগইন করা ইউজারের জন্য আইডি
  email?: string;                   // অপশনাল বা রিকোয়ার্ড (প্রয়োজন অনুযায়ী)
  orderedItems: TOrderItem[];
  totalPrice: number;               // প্রোডাক্টগুলোর সাবটোটাল প্রাইস
  grandTotal: number;               // ডেলিভারি চার্জসহ সর্বমোট প্রাইস
  trackingId?: string;              // অটো-জেনারেটেড ইউনিক ট্র্যাকিং আইডি
  status: TOrderStatus;
  courierName?: string;
  paymentStatus: TPaymentStatus;
  transactionId?: string;
  shippingAddress: {
    name: string;
    address: string;
    phone: number;
    shippingArea: TShippingArea;    // 'inside' (ঢাকার ভিতরে) অথবা 'outside' (ঢাকার বাইরে)
  };
}