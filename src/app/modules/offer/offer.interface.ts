import { Types } from "mongoose";

export interface IOfferProduct {
  productId: Types.ObjectId | string;
  name: string;
  slug: string;
  price: number;
  oldPrice?: number;
  image: string;
  color?: string;
  selectedSizes: string[];
  quantity: number;
}

export interface IOffer {
  _id?: Types.ObjectId | string;
  title: string;
  slug: string;
  description?: string;
  products: IOfferProduct[];
  discountType: "percentage" | "fixed";
  discountValue: number;
  freeShipping: boolean;
  minQuantity: number;
  maxQuantity: number;
  startDate: Date;
  endDate: Date;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}