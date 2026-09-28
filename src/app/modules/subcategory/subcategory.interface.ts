// src/modules/subcategory/subcategory.interface.ts
import { Types } from "mongoose";

export interface ISubcategory {
  _id?: Types.ObjectId;
  name: string;
  slug: string;
  categoryId: Types.ObjectId;   // 🔥 Parent reference
  description?: string;
  order: number;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}