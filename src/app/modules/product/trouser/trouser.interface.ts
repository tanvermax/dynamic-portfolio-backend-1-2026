import { Types } from "mongoose";

export interface ISizeChartRow {
  size: string;
  waist: string;
  halfThigh: string;
  length: string;
}

export interface ITrouser {
  _id?: Types.ObjectId | string;
  name: string;
  slug?: string;
  price: number;
  oldPrice?: number;
  description?: string;
  detailsDescription?: string;
  category: string;
  selectedSizes: string[];
  sizeChartMode: "table" | "image";
  sizeChartData?: ISizeChartRow[];
  sizeChartImage?: string;
  productImages: string[];
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}